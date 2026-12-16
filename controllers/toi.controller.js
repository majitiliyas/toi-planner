import { Toi, TOI_TYPES } from "../models/Toi.js";
import { Guest } from "../models/Guest.js";
import { Gift } from "../models/Gift.js";
import { getFormErrors } from "../helpers/formErrors.js";
import { toInputDate } from "../helpers/format.js";

const PAGE_SIZE = 6;

class ToiController {
  async getAll(req, res, next) {
    try {
      // String() protects from links like "?q=a&q=b", where Express gives an array.
      // A null byte (%00) is not allowed inside a regex, so it is removed.
      const q = String(req.query.q || "").replace(/\0/g, "").trim();
      const type = String(req.query.type || "");
      const sort = String(req.query.sort || "date_asc");

      const filter = {};
      if (q) {
        // Escape special characters, otherwise a search like "(((" breaks the regex.
        const safeText = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        // $or: the text can be in the title or in the hall. "i" ignores upper and lower case.
        filter.$or = [
          { title: { $regex: safeText, $options: "i" } },
          { hall: { $regex: safeText, $options: "i" } },
        ];
      }
      if (type) {
        filter.type = type;
      }

      // 1 means from small to big, -1 means from big to small.
      let sortRule = { date: 1 };
      if (sort === "date_desc") {
        sortRule = { date: -1 };
      } else if (sort === "budget_asc") {
        sortRule = { budget: 1 };
      } else if (sort === "budget_desc") {
        sortRule = { budget: -1 };
      }

      const total = await Toi.countDocuments(filter);
      const totalPages = Math.ceil(total / PAGE_SIZE);

      // Wrong page numbers (?page=-1, ?page=abc, ?page=99) become the first or the last page.
      let page = parseInt(req.query.page) || 1;
      if (page > totalPages) {
        page = totalPages;
      }
      if (page < 1) {
        page = 1;
      }

      // skip() jumps over the tois of the previous pages, limit() takes one page.
      // _id is the second sort key: tois with the same date or budget keep their order between pages.
      sortRule._id = 1;
      const tois = await Toi.find(filter)
        .sort(sortRule)
        .skip((page - 1) * PAGE_SIZE)
        .limit(PAGE_SIZE);

      res.render("pages/index", {
        title: "All tois",
        tois: tois,
        total: total,
        page: page,
        totalPages: totalPages,
        q: q,
        type: type,
        sort: sort,
        types: TOI_TYPES,
      });
    } catch (error) {
      next(error);
    }
  }

  newForm(req, res) {
    res.render("pages/toi-form", {
      title: "New toi",
      form: { title: "", type: "", date: "", hall: "", host: "", budget: "" },
      errors: {},
      types: TOI_TYPES,
      toiId: null,
    });
  }

  async create(req, res, next) {
    try {
      // We take only the fields of the form, so nobody can send extra ones.
      const { title, type, date, hall, host, budget } = req.body;
      const newToi = new Toi({ title, type, date, hall, host, budget });
      const result = await newToi.save();
      res.redirect(`/tois/${result._id}`);
    } catch (error) {
      const errors = getFormErrors(error);
      if (!errors) {
        return next(error);
      }
      // Show the same form again with the messages and the values the user typed.
      res.status(400).render("pages/toi-form", {
        title: "New toi",
        form: req.body,
        errors: errors,
        types: TOI_TYPES,
        toiId: null,
      });
    }
  }

  async getById(req, res, next) {
    try {
      const toi = await Toi.findById(req.params.id);
      // Unknown id: next() without an error goes on to the 404 page.
      if (!toi) {
        return next();
      }
      const guests = await Guest.find({ toi: toi._id }).sort({ name: 1 });

      // Only guests who come are counted in adults and kids.
      const stats = { adults: 0, kids: 0, declined: 0, waiting: 0 };
      guests.forEach((guest) => {
        if (guest.status === "coming") {
          stats.adults += guest.adults;
          stats.kids += guest.kids;
        } else if (guest.status === "declined") {
          stats.declined++;
        } else {
          stats.waiting++;
        }
      });

      // populate("guest") replaces the guest id with the guest document,
      // so the page can show gift.guest.name.
      const gifts = await Gift.find({ toi: toi._id }).populate("guest").sort({ createdAt: -1 });
      let giftsTotal = 0;
      gifts.forEach((gift) => {
        giftsTotal += gift.value || 0;
      });

      res.render("pages/toi-show", {
        title: toi.title,
        toi: toi,
        guests: guests,
        stats: stats,
        gifts: gifts,
        giftsTotal: giftsTotal,
      });
    } catch (error) {
      next(error);
    }
  }

  async editForm(req, res, next) {
    try {
      const toi = await Toi.findById(req.params.id);
      if (!toi) {
        return next();
      }
      res.render("pages/toi-form", {
        title: "Edit toi",
        form: {
          title: toi.title,
          type: toi.type,
          date: toInputDate(toi.date),
          hall: toi.hall,
          host: toi.host,
          budget: toi.budget,
        },
        errors: {},
        types: TOI_TYPES,
        toiId: toi._id,
      });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const { title, type, date, hall, host, budget } = req.body;
      // runValidators: without it findByIdAndUpdate skips the schema rules (min, enum, ...).
      const toi = await Toi.findByIdAndUpdate(
        req.params.id,
        { title, type, date, hall, host, budget },
        { runValidators: true, returnDocument: "after" }
      );
      if (!toi) {
        return next();
      }
      res.redirect(`/tois/${toi._id}`);
    } catch (error) {
      const errors = getFormErrors(error);
      if (!errors) {
        return next(error);
      }
      res.status(400).render("pages/toi-form", {
        title: "Edit toi",
        form: req.body,
        errors: errors,
        types: TOI_TYPES,
        toiId: req.params.id,
      });
    }
  }

  async delete(req, res, next) {
    try {
      const toi = await Toi.findByIdAndDelete(req.params.id);
      if (!toi) {
        return next();
      }
      // Guests and gifts of a deleted toi are useless, so we remove them too.
      await Guest.deleteMany({ toi: toi._id });
      await Gift.deleteMany({ toi: toi._id });
      res.redirect("/tois");
    } catch (error) {
      next(error);
    }
  }
}

export default new ToiController();
