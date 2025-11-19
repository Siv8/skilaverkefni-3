import { Router } from "express";
import {
  getRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  getRecipeCuisine,
} from "../controllers/recipeController.js";
import { validate } from "../middleware/validate.js";
import {
  validateRecipeCreate,
  validateRecipeUpdate,
} from "../schemas/recipeSchema.js";

const router = Router();


router.get("/", getRecipes);

router.get("/:id/cuisine", getRecipeCuisine);

router.get("/:id", getRecipeById);


router.post("/", validate(validateRecipeCreate), createRecipe);


router.put("/:id", validate(validateRecipeUpdate), updateRecipe);


router.delete("/:id", deleteRecipe);

export default router;