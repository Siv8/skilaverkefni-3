import db from "../config/db.js";

export interface Cuisine {
  id: number;
  name: string;
}

export async function getAllCuisines(): Promise<Cuisine[]> {
  return db.manyOrNone<Cuisine>(`
    SELECT id, name
    FROM cuisines
    ORDER BY id
  `);
}

export async function getCuisineById(id: number): Promise<Cuisine | null> {
  return db.oneOrNone<Cuisine>(
    `SELECT id, name FROM cuisines WHERE id = $1`,
    [id]
  );
}

export async function createCuisine(name: string): Promise<Cuisine> {
  return db.one<Cuisine>(
    `INSERT INTO cuisines (name)
     VALUES ($1)
     RETURNING id, name`,
    [name]
  );
}

export async function updateCuisine(
  id: number,
  name: string
): Promise<Cuisine | null> {
  return db.oneOrNone<Cuisine>(
    `UPDATE cuisines
     SET name = $1
     WHERE id = $2
     RETURNING id, name`,
    [name, id]
  );
}

export async function deleteCuisine(id: number): Promise<boolean> {
  const result = await db.result(
    `DELETE FROM cuisines WHERE id = $1`,
    [id]
  );
  return result.rowCount > 0;
}