import type { Request, Response, NextFunction } from "express";
import * as recipeModel from "../models/recipeModel.js";

export async function getRecipes(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const q = req.query.q as string | undefined;

    if (q && q.trim() === "") {
      return res.status(400).json({ error: "Search query is required" });
    }

    if (q) {
      const recipes = await recipeModel.searchRecipes(q);
      return res.json({ recipes });
    } else {
      const recipes = await recipeModel.getAllRecipes();
      return res.json(recipes);
    }
  } catch (err) {
    next(err);
  }
}

export async function getRecipeById(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Invalid recipe ID" });
    }

    const recipe = await recipeModel.getRecipeById(id);

    if (!recipe) {
      return res.status(404).json({ error: "Recipe not found" });
    }

    res.json(recipe);
  } catch (err) {
    next(err);
  }
}

export async function createRecipe(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const recipe = await recipeModel.createRecipe(req.body);

    return res.status(201).json(recipe);
  } catch (err: any) {
    
    if (err.code === "23503") {
      return res.status(400).json({
        error: "Resource not found",
        message: "Referenced resource with given ID does not exist",
      });
    }

    next(err);
  }
}

export async function getRecipeCuisine(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Invalid recipe ID" });
    }

    const cuisine = await recipeModel.getCuisineByRecipeId(id);

    if (!cuisine) {
      return res.status(404).json({ error: "Cuisine not found" });
    }

    return res.json(cuisine);
  } catch (err) {
    next(err);
  }
}

export async function updateRecipe(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Invalid recipe ID" });
    }

    const updated = await recipeModel.updateRecipe(id, req.body);

    if (!updated) {
      return res.status(404).json({ error: "Recipe not found" });
    }

    res.json(updated);
  } catch (err: any) {
    if (err.code === "23503") {
      return res.status(400).json({
        error: "Resource not found",
        message: "Referenced resource with given ID does not exist",
      });
    }

    next(err);
  }
}

export async function deleteRecipe(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Invalid recipe ID" });
    }

    const deleted = await recipeModel.deleteRecipe(id);

    if (!deleted) {
      return res.status(404).json({ error: "Recipe not found" });
    }

    return res.status(204).send();
  } catch (err) {
    next(err);
  }
}