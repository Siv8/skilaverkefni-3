import type { RecipeCreateInput, RecipeUpdateInput } from "../models/recipeModel.js";

interface ValidationErrorDetail {
  field: string;
  message: string;
}

interface ValidationError {
  error: string;
  details?: ValidationErrorDetail[];
}

function buildError(details: ValidationErrorDetail[]): ValidationError {
  if (details.length === 1) {
    return { error: details[0].message };
  }
  return {
    error: "Validation failed",
    details,
  };
}

export function validateRecipeCreate(body: any): ValidationError | null {
  const details: ValidationErrorDetail[] = [];

  if (!body || typeof body !== "object") {
    return { error: "Invalid body" };
  }

  const data = body as RecipeCreateInput;

  
  if (!data.title || typeof data.title !== "string" || data.title.trim() === "") {
    details.push({ field: "title", message: "Title is required" });
  } else if (data.title.length > 255) {
    details.push({ field: "title", message: "Title too long" });
  }

 
  if (data.description !== undefined && typeof data.description !== "string") {
    details.push({ field: "description", message: "Description must be a string" });
  }

 
  if (data.cook_time_minutes !== undefined) {
    if (typeof data.cook_time_minutes !== "number" || !Number.isInteger(data.cook_time_minutes)) {
      details.push({
        field: "cook_time_minutes",
        message: "Cook time must be a number",
      });
    } else if (data.cook_time_minutes <= 0) {
      details.push({
        field: "cook_time_minutes",
        message: "Cook time must be a positive number",
      });
    }
  }

  if (data.difficulty !== undefined) {
    if (typeof data.difficulty !== "string") {
      details.push({
        field: "difficulty",
        message: "Difficulty must be a string",
      });
    } else if (data.difficulty.length > 50) {
      details.push({
        field: "difficulty",
        message: "Difficulty too long",
      });
    }
  }

  if (data.rating !== undefined) {
    if (typeof data.rating !== "number") {
      details.push({
        field: "rating",
        message: "Rating must be a number",
      });
    } else if (data.rating < 0 || data.rating > 5) {
      details.push({
        field: "rating",
        message: "Rating must be between 0 and 5",
      });
    } else {
      const multiplied = data.rating * 10;
      if (!Number.isInteger(multiplied)) {
        details.push({
          field: "rating",
          message: "Rating must have at most 1 decimal place",
        });
      }
    }
  }

  if (data.cuisine_id === undefined || data.cuisine_id === null) {
    details.push({
      field: "cuisine_id",
      message: "Cuisine ID required",
    });
  } else if (typeof data.cuisine_id !== "number" || !Number.isInteger(data.cuisine_id)) {
    details.push({
      field: "cuisine_id",
      message: "Cuisine ID must be a number",
    });
  }

  return details.length ? buildError(details) : null;
}

export function validateRecipeUpdate(body: any): ValidationError | null {
  if (!body || typeof body !== "object") {
    return { error: "Invalid body" };
  }

  const data = body as RecipeUpdateInput;
  const details: ValidationErrorDetail[] = [];

  if (data.title !== undefined) {
    if (typeof data.title !== "string" || data.title.trim() === "") {
      details.push({ field: "title", message: "Title is required" });
    } else if (data.title.length > 255) {
      details.push({ field: "title", message: "Title too long" });
    }
  }

  if (data.description !== undefined && typeof data.description !== "string") {
    details.push({ field: "description", message: "Description must be a string" });
  }

  if (data.cook_time_minutes !== undefined) {
    if (typeof data.cook_time_minutes !== "number" || !Number.isInteger(data.cook_time_minutes)) {
      details.push({
        field: "cook_time_minutes",
        message: "Cook time must be a number",
      });
    } else if (data.cook_time_minutes <= 0) {
      details.push({
        field: "cook_time_minutes",
        message: "Cook time must be a positive number",
      });
    }
  }

  if (data.difficulty !== undefined) {
    if (typeof data.difficulty !== "string") {
      details.push({
        field: "difficulty",
        message: "Difficulty must be a string",
      });
    } else if (data.difficulty.length > 50) {
      details.push({
        field: "difficulty",
        message: "Difficulty too long",
      });
    }
  }

  if (data.rating !== undefined) {
    if (typeof data.rating !== "number") {
      details.push({
        field: "rating",
        message: "Rating must be a number",
      });
    } else if (data.rating < 0 || data.rating > 5) {
      details.push({
        field: "rating",
        message: "Rating must be between 0 and 5",
      });
    } else {
      const multiplied = data.rating * 10;
      if (!Number.isInteger(multiplied)) {
        details.push({
          field: "rating",
          message: "Rating must have at most 1 decimal place",
        });
      }
    }
  }

  if (data.cuisine_id !== undefined) {
    if (typeof data.cuisine_id !== "number" || !Number.isInteger(data.cuisine_id)) {
      details.push({
        field: "cuisine_id",
        message: "Cuisine ID must be a number",
      });
    }
  }

  return details.length ? buildError(details) : null;
}