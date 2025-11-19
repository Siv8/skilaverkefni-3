export interface CuisineCreateInput {
  name: string;
}

export interface CuisineUpdateInput {
  name?: string;
}


export function validateCuisineCreate(body: any) {
  if (!body || typeof body.name !== "string" || body.name.trim() === "") {
    return { error: "Cuisine name is required" };
  }

  if (body.name.length > 255) {
    return { error: "Name too long" };
  }

  return null;
}

export function validateCuisineUpdate(body: any) {
  if (!body || typeof body !== "object") {
    return { error: "Invalid body" };
  }

  if (body.name !== undefined) {
    if (typeof body.name !== "string" || body.name.trim() === "") {
      return { error: "Cuisine name is required" };
    }
    if (body.name.length > 255) {
      return { error: "Name too long" };
    }
  }

  return null;
}