import { describe, it, expect } from "vitest";
import {
  validateCuisineCreate,
  validateCuisineUpdate,
} from "../src/schemas/cuisineSchema.js";

describe("Cuisine Schema Validation", () => {
  describe("validateCuisineCreate", () => {
    it("fails when name is missing", () => {
      const result = validateCuisineCreate({});
      expect(result).toEqual({ error: "Cuisine name is required" });
    });

    it("fails when name is empty string", () => {
      const result = validateCuisineCreate({ name: "" });
      expect(result).toEqual({ error: "Cuisine name is required" });
    });

    it("fails when name is too long", () => {
      const longName = "a".repeat(300);
      const result = validateCuisineCreate({ name: longName });
      expect(result).toEqual({ error: "Name too long" });
    });

    it("passes with valid name", () => {
      const result = validateCuisineCreate({ name: "Italian" });
      expect(result).toBeNull();
    });
  });

  describe("validateCuisineUpdate", () => {
    it("fails when invalid name is provided", () => {
      const result = validateCuisineUpdate({ name: "" });
      expect(result).toEqual({ error: "Cuisine name is required" });
    });

    it("passes when name is omitted (partial update)", () => {
      const result = validateCuisineUpdate({});
      expect(result).toBeNull();
    });
  });
});
