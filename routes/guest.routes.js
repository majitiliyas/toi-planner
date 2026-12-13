import { Router } from "express";
import guestController from "../controllers/guest.controller.js";

const router = Router();

router.get("/new", guestController.newForm);
router.post("/", guestController.create);
router.get("/:id", guestController.getById);
router.get("/:id/edit", guestController.editForm);
router.put("/:id", guestController.update);
router.delete("/:id", guestController.delete);

export default router;
