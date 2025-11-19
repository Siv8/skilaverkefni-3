import type { Request, Response, NextFunction } from "express";

type SchemaFn = (body: any) => any | null;

export function validate(schemaFn: SchemaFn) {
  return (req: Request, res: Response, next: NextFunction) => {
    const error = schemaFn(req.body);

    if (error) {
      return res.status(400).json(error);
    }

    next();
  };
}