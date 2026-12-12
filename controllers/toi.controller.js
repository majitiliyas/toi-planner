import { Toi, TOI_TYPES } from "../models/Toi.js";
import { getFormErrors } from "../helpers/formErrors.js";
import { toInputDate } from "../helpers/format.js";

class ToiController {
  async getAll(req, res, next) {
    try {
      // String() protects from links like "?q=a&q=b", where Express gives an array.
      const q = String(req.query.q || "").trim();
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

      const tois = await Toi.find(filter).sort(sortRule);

      res.render("pages/index", {
        title: "All tois",
        tois: tois,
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
      res.render("pages/toi-show", { title: toi.title, toi: toi });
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
      res.redirect("/tois");
    } catch (error) {
      next(error);
    }
  }
}

export default new ToiController();
