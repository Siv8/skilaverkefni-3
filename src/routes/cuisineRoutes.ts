import { Router } from "express";
import {
  getAllCuisines,
  createCuisine,
  updateCuisine,
  deleteCuisine,
  getCuisineById,
  getRecipesByCuisine
} from "../controllers/cuisineController.js";
import { validate } from "../middleware/validate.js";
import {
  validateCuisineCreate,
  validateCuisineUpdate,
} from "../schemas/cuisineSchema.js";

const router = Router();

router.get("/", getAllCuisines);

router.get("/:id/recipes", getRecipesByCuisine);

router.get("/:id", getCuisineById);

router.post("/", validate(validateCuisineCreate), createCuisine);

router.put(
  "/:id",
  validate(validateCuisineUpdate),
  updateCuisine
);

router.delete("/:id", deleteCuisine);

export default router;