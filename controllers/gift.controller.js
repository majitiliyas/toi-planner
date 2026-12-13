import { Guest } from "../models/Guest.js";
import { Gift } from "../models/Gift.js";
import { getFormErrors } from "../helpers/formErrors.js";

class GiftController {
  async create(req, res, next) {
    try {
      const guest = await Guest.findById(req.body.guest).populate("toi");
      if (!guest) {
        return next();
      }

      try {
        // The toi is taken from the guest, so a gift cannot get a wrong toi.
        const { item, value } = req.body;
        const newGift = new Gift({ toi: guest.toi._id, guest: guest._id, item, value });
        await newGift.save();
        res.redirect(`/guests/${guest._id}`);
      } catch (error) {
        const errors = getFormErrors(error);
        if (!errors) {
          return next(error);
        }
        // The gift form is on the guest page, so we show this page again with the errors.
        const gifts = await Gift.find({ guest: guest._id }).sort({ createdAt: -1 });
        res.status(400).render("pages/guest-show", {
          title: guest.name,
          guest: guest,
          gifts: gifts,
          form: req.body,
          errors: errors,
        });
      }
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const gift = await Gift.findByIdAndDelete(req.params.id);
      if (!gift) {
        return next();
      }
      res.redirect(`/guests/${gift.guest}`);
    } catch (error) {
      next(error);
    }
  }
}

export default new GiftController();
