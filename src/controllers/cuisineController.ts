import type { Request, Response, NextFunction } from "express";
import * as cuisineModel from "../models/cuisineModel.js";
import * as recipeModel from "../models/recipeModel.js";

export async function getAllCuisines(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const pageRaw = req.query.page as string | undefined;
    const limitRaw = req.query.limit as string | undefined;
    const sortRaw = (req.query.sort as string | undefined) || "id";
    const orderRaw = (req.query.order as string | undefined) || "asc";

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

  
    const sort = sortRaw.toLowerCase();
    const order = orderRaw.toLowerCase() === "desc" ? "DESC" : "ASC";

    const allowedSort: Record<string, string> = {
      id: "id",
      name: "name",
    };

    const sortColumn = allowedSort[sort] ?? allowedSort.id;

    const cuisines = await cuisineModel.getAllCuisines(
      safeLimit,
      offset,
      sortColumn,
      order
    );

    res.json(cuisines);
  } catch (err) {
    next(err);
  }
}

export async function getCuisineById(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Invalid cuisine ID" });
    }

    const cuisine = await cuisineModel.getCuisineById(id);

    if (!cuisine) {
      return res.status(404).json({ error: "Cuisine not found" });
    }

    res.json(cuisine);
  } catch (err) {
    next(err);
  }
}

export async function getRecipesByCuisine(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Invalid cuisine ID" });
    }

    const pageRaw = req.query.page as string | undefined;
    const limitRaw = req.query.limit as string | undefined;
    const sortRaw = (req.query.sort as string | undefined) || "id";
    const orderRaw = (req.query.order as string | undefined) || "asc";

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

    const recipes = await recipeModel.getRecipesByCuisineId(
      id,
      safeLimit,
      offset,
      sortColumn,
      order
    );

    return res.json(recipes);
  } catch (err) {
    next(err);
  }
}

export async function createCuisine(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { name } = req.body;

     const existing = await cuisineModel.getCuisineByNameCaseInsensitive(name);
    if (existing) {
      return res.status(400).json({
        error: "Cuisine already exists",
        message: `Cuisine with name '${name}' already exists`,
      });
    }

    const cuisine = await cuisineModel.createCuisine(name);

    return res.status(201).json(cuisine);
  } catch (err: any) {
    if (err.code === "23505") {
      return res.status(400).json({
        error: "Cuisine already exists",
        message: `Cuisine with name '${req.body.name}' already exists`,
      });
    }

    next(err);
  }
}

export async function updateCuisine(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Invalid cuisine ID" });
    }

    const { name } = req.body;

     if (name) {
      const existing = await cuisineModel.getCuisineByNameCaseInsensitive(name);
      if (existing && existing.id !== id) {
        return res.status(400).json({
          error: "Cuisine already exists",
          message: `Cuisine with name '${name}' already exists`,
        });
      }
    }

    const updated = await cuisineModel.updateCuisine(id, name);

    if (!updated) {
      return res.status(404).json({ error: "Cuisine not found" });
    }

    res.json(updated);
  } catch (err: any) {
    if (err.code === "23505") {
      return res.status(400).json({
        error: "Cuisine already exists",
        message: `Cuisine with name '${req.body.name}' already exists`,
      });
    }

    next(err);
  }
}

export async function deleteCuisine(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Invalid cuisine ID" });
    }

    const deleted = await cuisineModel.deleteCuisine(id);

    if (!deleted) {
      return res.status(404).json({ error: "Cuisine not found" });
    }

    return res.status(204).send();
  } catch (err) {
    next(err);
  }
}