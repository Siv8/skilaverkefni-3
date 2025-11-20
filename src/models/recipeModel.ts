import db from "../config/db.js";

export interface Recipe {
  id: number;
  title: string;
  description: string | null;
  cook_time_minutes: number | null;
  difficulty: string | null;
  rating: number | null;
  created_at: string;
  cuisine_id: number;
  cuisine_name: string;
}

export interface RecipeCreateInput {
  title: string;
  description?: string;
  cook_time_minutes?: number;
  difficulty?: string;
  rating?: number;
  cuisine_id: number;
}

export interface RecipeUpdateInput {
  title?: string;
  description?: string;
  cook_time_minutes?: number;
  difficulty?: string;
  rating?: number;
  cuisine_id?: number;
}

export async function getAllRecipes(
  limit: number,
  offset: number,
  sortColumn: string,
  sortDirection: "ASC" | "DESC"
): Promise<Recipe[]> {
  const query = `
    SELECT
      r.id,
      r.title,
      r.description,
      r.cook_time_minutes,
      r.difficulty,
      r.rating,
      r.created_at,
      r.cuisine_id,
      c.name AS cuisine_name
    FROM recipes r
    JOIN cuisines c ON r.cuisine_id = c.id
    ORDER BY ${sortColumn} ${sortDirection}
    LIMIT $1 OFFSET $2
  `;

  return db.manyOrNone<Recipe>(query, [limit, offset]);
}

export async function getRecipeById(id: number): Promise<Recipe | null> {
  return db.oneOrNone<Recipe>(
    `
    SELECT
      r.id,
      r.title,
      r.description,
      r.cook_time_minutes,
      r.difficulty,
      r.rating,
      r.created_at,
      r.cuisine_id,
      c.name AS cuisine_name
    FROM recipes r
    JOIN cuisines c ON r.cuisine_id = c.id
    WHERE r.id = $1
    `,
    [id]
  );
}

export async function createRecipe(input: RecipeCreateInput): Promise<Recipe> {
  const {
    title,
    description,
    cook_time_minutes,
    difficulty,
    rating,
    cuisine_id,
  } = input;

  return db.one<Recipe>(
    `
    INSERT INTO recipes (
      title,
      description,
      cook_time_minutes,
      difficulty,
      rating,
      cuisine_id
    )
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING
      id,
      title,
      description,
      cook_time_minutes,
      difficulty,
      rating,
      created_at,
      cuisine_id,
      (SELECT name FROM cuisines WHERE id = cuisine_id) AS cuisine_name
    `,
    [title, description ?? null, cook_time_minutes ?? null, difficulty ?? null, rating ?? null, cuisine_id]
  );
}

export async function updateRecipe(
  id: number,
  input: RecipeUpdateInput
): Promise<Recipe | null> {
  
  const fields: string[] = [];
  const values: any[] = [];
  let idx = 1;

  if (input.title !== undefined) {
    fields.push(`title = $${idx++}`);
    values.push(input.title);
  }
  if (input.description !== undefined) {
    fields.push(`description = $${idx++}`);
    values.push(input.description);
  }
  if (input.cook_time_minutes !== undefined) {
    fields.push(`cook_time_minutes = $${idx++}`);
    values.push(input.cook_time_minutes);
  }
  if (input.difficulty !== undefined) {
    fields.push(`difficulty = $${idx++}`);
    values.push(input.difficulty);
  }
  if (input.rating !== undefined) {
    fields.push(`rating = $${idx++}`);
    values.push(input.rating);
  }
  if (input.cuisine_id !== undefined) {
    fields.push(`cuisine_id = $${idx++}`);
    values.push(input.cuisine_id);
  }

  if (fields.length === 0) {
   
    const existing = await getRecipeById(id);
    return existing;
  }

  const query = `
    UPDATE recipes
    SET ${fields.join(", ")}
    WHERE id = $${idx}
    RETURNING
      id,
      title,
      description,
      cook_time_minutes,
      difficulty,
      rating,
      created_at,
      cuisine_id,
      (SELECT name FROM cuisines WHERE id = cuisine_id) AS cuisine_name
  `;
  values.push(id);

  return db.oneOrNone<Recipe>(query, values);
}

export async function deleteRecipe(id: number): Promise<boolean> {
  const result = await db.result(
    `DELETE FROM recipes WHERE id = $1`,
    [id]
  );
  return result.rowCount > 0;
}

export async function getRecipesByCuisineId(
  cuisineId: number,
  limit: number,
  offset: number,
  sortColumn: string,
  sortDirection: "ASC" | "DESC"
): Promise<Recipe[]> {
  const sql = `
    SELECT
      r.id,
      r.title,
      r.description,
      r.cook_time_minutes,
      r.difficulty,
      r.rating,
      r.created_at,
      r.cuisine_id,
      c.name AS cuisine_name
    FROM recipes r
    JOIN cuisines c ON r.cuisine_id = c.id
    WHERE r.cuisine_id = $1
    ORDER BY ${sortColumn} ${sortDirection}
    LIMIT $2 OFFSET $3
  `;

  return db.manyOrNone<Recipe>(sql, [cuisineId, limit, offset]);
}

export async function searchRecipes(
  query: string,
  limit: number,
  offset: number,
  sortColumn: string,
  sortDirection: "ASC" | "DESC"
): Promise<Recipe[]> {
  const q = `%${query}%`;

  const sql = `
    SELECT
      r.id,
      r.title,
      r.description,
      r.cook_time_minutes,
      r.difficulty,
      r.rating,
      r.created_at,
      r.cuisine_id,
      c.name AS cuisine_name
    FROM recipes r
    JOIN cuisines c ON r.cuisine_id = c.id
    WHERE
      r.title ILIKE $1
      OR r.description ILIKE $1
      OR c.name ILIKE $1
    ORDER BY ${sortColumn} ${sortDirection}
    LIMIT $2 OFFSET $3
  `;

  return db.manyOrNone<Recipe>(sql, [q, limit, offset]);
}

export interface RecipeCuisine {
  id: number;
  name: string;
}

export async function getCuisineByRecipeId(
  recipeId: number
): Promise<RecipeCuisine | null> {
  return db.oneOrNone<RecipeCuisine>(
    `
    SELECT c.id, c.name
    FROM recipes r
    JOIN cuisines c ON r.cuisine_id = c.id
    WHERE r.id = $1
    `,
    [recipeId]
  );
}