import express from "express";
import dotenv from "dotenv";
import cuisineRoutes from "./routes/cuisineRoutes.js";
import recipeRoutes from "./routes/recipeRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

dotenv.config();

const app = express();

app.use(express.json());


app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});


app.use("/api/cuisines", cuisineRoutes);
app.use("/api/recipes", recipeRoutes);


app.use(errorHandler);

export default app;