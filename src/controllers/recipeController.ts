import type { Request, Response, NextFunction } from "express";
import * as recipeModel from "../models/recipeModel.js";

export async function getRecipes(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const q = req.query.q as string | undefined;

    
    const pageRaw = req.query.page as string | undefined;
    const limitRaw = req.query.limit as string | undefined;

    const page = pageRaw ? Number(pageRaw) : 1;
    const limit = limitRaw ? Number(limitRaw) : 10;

    if (!Number.isInteger(page) || page < 1) {
      return res.status(400).json({ error: "Invalid page number" });
    }

    if (!Number.isInteger(limit) || limit < 1) {
      return res.status(400).json({ error: "Invalid limit value" });
    }

    const safeLimit = Math.min(limit, 100);
    const offset = (page - 1) * safeLimit;

   
    const sortRaw = (req.query.sort as string | undefined) || "id";
    const orderRaw = (req.query.order as string | undefined) || "asc";

    const sort = sortRaw.toLowerCase();
    const order: "ASC" | "DESC" =
      orderRaw.toLowerCase() === "desc" ? "DESC" : "ASC";

    const allowedSort: Record<string, string> = {
      id: "r.id",
      title: "r.title",
      rating: "r.rating",
      created_at: "r.created_at",
      cook_time_minutes: "r.cook_time_minutes",
    };

    const sortColumn = allowedSort[sort] ?? allowedSort.id;

    
    if (typeof q === "string" && q.trim() === "") {
      return res.status(400).json({ error: "Search query is required" });
    }

    if (q) {
      const recipes = await recipeModel.searchRecipes(
        q,
        safeLimit,
        offset,
        sortColumn,
        order
      );
      return res.json({ recipes });
    } else {
      const recipes = await recipeModel.getAllRecipes(
        safeLimit,
        offset,
        sortColumn,
        order
      );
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