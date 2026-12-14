import { Router } from "express";
import rsvpController from "../controllers/rsvp.controller.js";

const router = Router();

router.get("/:code", rsvpController.show);
router.put("/:code", rsvpController.save);

export default router;
