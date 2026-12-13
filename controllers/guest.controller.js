import { Toi } from "../models/Toi.js";
import { Guest, STATUSES } from "../models/Guest.js";
import { Gift } from "../models/Gift.js";
import { getFormErrors } from "../helpers/formErrors.js";

class GuestController {
  async newForm(req, res, next) {
    try {
      // The toi id comes from the link "/guests/new?toi=<id>" on the toi page.
      const toi = await Toi.findById(req.query.toi);
      if (!toi) {
        return next();
      }
      res.render("pages/guest-form", {
        title: "New guest",
        toi: toi,
        form: { name: "", phone: "", status: "invited", adults: 1, kids: 0, plusOne: "", comment: "" },
        errors: {},
        statuses: STATUSES,
        guestId: null,
      });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const toi = await Toi.findById(req.body.toi);
      if (!toi) {
        return next();
      }

      try {
        // Only the fields of the form are taken, so nobody can send their own "code".
        const { name, phone, status, adults, kids, plusOne, comment } = req.body;
        const newGuest = new Guest({ toi: toi._id, name, phone, status, adults, kids, plusOne, comment });
        await newGuest.save();
        res.redirect(`/tois/${toi._id}`);
      } catch (error) {
        const errors = getFormErrors(error);
        if (!errors) {
          return next(error);
        }
        res.status(400).render("pages/guest-form", {
          title: "New guest",
          toi: toi,
          form: req.body,
          errors: errors,
          statuses: STATUSES,
          guestId: null,
        });
      }
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      // populate("toi") loads the whole toi document instead of only its id.
      const guest = await Guest.findById(req.params.id).populate("toi");
      if (!guest) {
        return next();
      }
      const gifts = await Gift.find({ guest: guest._id }).sort({ createdAt: -1 });

      res.render("pages/guest-show", {
        title: guest.name,
        guest: guest,
        gifts: gifts,
        form: { item: "", value: "" },
        errors: {},
      });
    } catch (error) {
      next(error);
    }
  }

  async editForm(req, res, next) {
    try {
      const guest = await Guest.findById(req.params.id).populate("toi");
      if (!guest) {
        return next();
      }
      res.render("pages/guest-form", {
        title: "Edit guest",
        toi: guest.toi,
        form: guest,
        errors: {},
        statuses: STATUSES,
        guestId: guest._id,
      });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      // The guest is loaded first: if the form has errors, the page still needs the toi.
      const guest = await Guest.findById(req.params.id).populate("toi");
      if (!guest) {
        return next();
      }

      try {
        const { name, phone, status, adults, kids, plusOne, comment } = req.body;
        await Guest.findByIdAndUpdate(
          guest._id,
          { name, phone, status, adults, kids, plusOne, comment },
          { runValidators: true }
        );
        res.redirect(`/guests/${guest._id}`);
      } catch (error) {
        const errors = getFormErrors(error);
        if (!errors) {
          return next(error);
        }
        res.status(400).render("pages/guest-form", {
          title: "Edit guest",
          toi: guest.toi,
          form: req.body,
          errors: errors,
          statuses: STATUSES,
          guestId: guest._id,
        });
      }
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const guest = await Guest.findByIdAndDelete(req.params.id);
      if (!guest) {
        return next();
      }
      // Gifts of a deleted guest are removed too.
      await Gift.deleteMany({ guest: guest._id });
      res.redirect(`/tois/${guest.toi}`);
    } catch (error) {
      next(error);
    }
  }
}

export default new GuestController();
