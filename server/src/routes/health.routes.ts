/**
 * Defines API and database health-check endpoints.
 * Keeping health routes separate prevents app.ts from accumulating endpoint logic.
 */

import { Router } from "express";

import { pool } from "../db/client.js";

const healthRouter = Router();

// Confirms that the API server is running.
healthRouter.get("/", (_request, response) => {
  response.status(200).json({
    status: "ok",
    service: "roadmap-progress-tracker-api"
  });
});

// Checks whether the API can communicate with PostgreSQL.
healthRouter.get("/database", async (_request, response) => {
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

export default healthRouter;
