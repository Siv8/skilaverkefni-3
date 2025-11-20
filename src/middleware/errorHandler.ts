import type { Request, Response, NextFunction } from "express";

export function errorHandler(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  console.error(err);

   if (err.code === "ECONNREFUSED" || err.code === "57P01") {
    return res.status(503).json({
      error: "Database connection failed",
      message: "Please try again later",
    });
  }

  const status = err.status || 500;
  if (status === 500) {
    return res.status(500).json({
      error: "Internal server error",
      message: "Something went wrong",
    });
  }

 res.status(status).json({
    error: err.message || "Unknown error",
  });
}