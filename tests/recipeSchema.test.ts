
import { describe, it, expect } from "vitest";
import {
  validateRecipeCreate,
  validateRecipeUpdate,
} from "../src/schemas/recipeSchema.js";

describe("Recipe Schema Validation", () => {
  describe("validateRecipeCreate", () => {
    it("fails when title is missing", () => {
      const result = validateRecipeCreate({ cuisine_id: 1 });

      expect(result).not.toBeNull();
      if (!result) return;

      expect(result.error).toBe("Title is required");
    });

    it("fails with multiple validation errors", () => {
      const result = validateRecipeCreate({
        title: "",
        cook_time_minutes: -5,
        rating: 7,
        cuisine_id: "abc",
      });

      expect(result).not.toBeNull();
      if (!result) return;

      expect(result.error).toBe("Validation failed");
      expect(result.details?.length).toBe(4);
    });

    it("fails when rating has more than 1 decimal", () => {
      const result = validateRecipeCreate({
        title: "Pizza",
        rating: 4.55,
        cuisine_id: 1,
      });

      expect(result).not.toBeNull();
      if (!result) return;

    
      expect(result.error).toBe("Rating must have at most 1 decimal place");
    });

    it("passes for valid recipe", () => {
      const result = validateRecipeCreate({
        title: "Pizza",
        cuisine_id: 1,
        cook_time_minutes: 20,
        difficulty: "easy",
        rating: 4.5,
      });

      expect(result).toBeNull();
    });
  });

  describe("validateRecipeUpdate", () => {
    it("fails when invalid rating is provided", () => {
      const result = validateRecipeUpdate({ rating: 100 });

      expect(result).not.toBeNull();
      if (!result) return;

    
      expect(result.error).toBe("Rating must be between 0 and 5");
    });

    it("passes when valid partial data is provided", () => {
      const result = validateRecipeUpdate({ rating: 4.5 });
      expect(result).toBeNull();
    });
  });
});
