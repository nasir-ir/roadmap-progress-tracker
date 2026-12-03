/**
 * Handles HTTP requests for API and database health checks.
 * Controllers translate service results into HTTP responses without containing database queries.
 */

import type { RequestHandler } from "express";

import { checkDatabaseConnection } from "../services/health.service.js";

export const getApiHealth: RequestHandler = (_request, response) => {
  response.status(200).json({
    status: "ok",
    service: "roadmap-progress-tracker-api"
  });
};

export const getDatabaseHealth: RequestHandler = async (_request, response) => {
  const isConnected = await checkDatabaseConnection();

  if (!isConnected) {
    response.status(503).json({
      status: "error",
      database: "disconnected"
    });

    return;
  }

  response.status(200).json({
    status: "ok",
    database: "connected"
  });
};
