import { Toi, TOI_TYPES } from "../models/Toi.js";
import { getFormErrors } from "../helpers/formErrors.js";
import { toInputDate } from "../helpers/format.js";

class ToiController {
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
