import { Router } from "express";
import giftController from "../controllers/gift.controller.js";

const router = Router();

router.post("/", giftController.create);
router.get("/:id", giftController.show);
router.get("/:id/edit", giftController.editForm);
router.put("/:id", giftController.update);
router.delete("/:id", giftController.delete);

export default router;
