import { Router } from "express";
import toiController from "../controllers/toi.controller.js";

const router = Router();

router.get("/", toiController.getAll);
// "/new" must be above "/:id", otherwise Express would read "new" as an id.
router.get("/new", toiController.newForm);
router.post("/", toiController.create);
router.get("/:id", toiController.getById);
router.get("/:id/edit", toiController.editForm);
router.put("/:id", toiController.update);
router.delete("/:id", toiController.delete);

export default router;
