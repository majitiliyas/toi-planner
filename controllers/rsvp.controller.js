import { Guest } from "../models/Guest.js";
import { getFormErrors } from "../helpers/formErrors.js";
import { isPassed } from "../helpers/format.js";

class RsvpController {
  async show(req, res, next) {
    try {
      // The guest is found by the code from the link, not by _id.
      const guest = await Guest.findOne({ code: req.params.code }).populate("toi");
      if (!guest) {
        return next();
      }
      res.render("pages/rsvp", {
        title: "Invitation",
        guest: guest,
        form: guest,
        errors: {},
        saved: false,
      });
    } catch (error) {
      next(error);
    }
  }

  async save(req, res, next) {
    try {
      const guest = await Guest.findOne({ code: req.params.code }).populate("toi");
      if (!guest) {
        return next();
      }
      // After the day of the toi the answer cannot be changed.
      if (isPassed(guest.toi.date)) {
        return res.redirect(`/rsvp/${guest.code}`);
      }

      try {
        // The guest can change only the answer. Name and phone stay as the organizer wrote them.
        const { status, adults, kids, plusOne, comment } = req.body;
        guest.status = status === "declined" ? "declined" : "coming";
        guest.comment = comment;
        // A guest who declines does not need to fill in the numbers.
        if (guest.status === "coming") {
          guest.adults = adults;
          guest.kids = kids;
          guest.plusOne = plusOne;
        }
        await guest.save();
        res.render("pages/rsvp", {
          title: "Invitation",
          guest: guest,
          form: guest,
          errors: {},
          saved: true,
        });
      } catch (error) {
        const errors = getFormErrors(error);
        if (!errors) {
          return next(error);
        }
        res.status(400).render("pages/rsvp", {
          title: "Invitation",
          guest: guest,
          form: req.body,
          errors: errors,
          saved: false,
        });
      }
    } catch (error) {
      next(error);
    }
  }
}

export default new RsvpController();
