import { Toi, TOI_TYPES } from "../models/Toi.js";
import { getFormErrors } from "../helpers/formErrors.js";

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
}

export default new ToiController();
