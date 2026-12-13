import { Router } from "express";
import giftController from "../controllers/gift.controller.js";

const router = Router();

router.post("/", giftController.create);
router.delete("/:id", giftController.delete);

export default router;
