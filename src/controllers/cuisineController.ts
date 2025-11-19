import type { Request, Response, NextFunction } from "express";
import * as cuisineModel from "../models/cuisineModel.js";
import * as recipeModel from "../models/recipeModel.js";

export async function getAllCuisines(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const cuisines = await cuisineModel.getAllCuisines();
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

    const recipes = await recipeModel.getRecipesByCuisineId(id);

 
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