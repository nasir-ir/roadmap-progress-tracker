/**
 * Converts unmatched API requests into a standard not-found error.
 * Registering this after routes keeps unknown URLs out of individual route handlers.
 */

import type { RequestHandler } from "express";

import { AppError } from "../errors/app-error.js";

export const notFoundHandler: RequestHandler = (request, _response, next) => {
  next(
    new AppError(
      `Route not found: ${request.method} ${request.originalUrl}`,
      404,
      "ROUTE_NOT_FOUND"
    )
  );
};
