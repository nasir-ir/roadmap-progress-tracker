/**
 * Creates the Express application and registers its HTTP routes.
 * Keeping app configuration separate from server startup makes it easier to test.
 */

import express from "express";

import { errorHandler } from "./middleware/error-handler.js";
import { notFoundHandler } from "./middleware/not-found.js";
import { pool } from "./db/client.js";

const app = express();

app.use(express.json());

// Confirms that the API server is running.
app.get("/health", (_request, response) => {
  response.status(200).json({
    status: "ok",
    service: "roadmap-progress-tracker-api"
  });
});

// Checks whether the API can communicate with PostgreSQL.
app.get("/health/database", async (_request, response) => {
  try {
    await pool.query("SELECT 1");

    response.status(200).json({
      status: "ok",
      database: "connected"
    });
  } catch (error) {
    console.error("Database connection check failed:", error);

    response.status(503).json({
      status: "error",
      database: "disconnected"
    });
  }
});

// Requests that do not match a route become standard 404 errors.
app.use(notFoundHandler);

// Error handling must be registered after routes and not-found middleware.
app.use(errorHandler);

export default app;
