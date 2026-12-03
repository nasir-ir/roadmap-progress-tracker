/**
 * Converts application, validation, parsing, and database errors into consistent API responses.
 * A single error boundary keeps internal details out of client responses.
 */

import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";

import { AppError } from "../errors/app-error.js";

interface DatabaseError extends Error {
  code: string;
}

function isDatabaseError(error: unknown): error is DatabaseError {
  if (typeof error !== "object" || error === null || !("code" in error)) {
    return false;
  }

  return typeof error.code === "string";
}

function isMalformedJsonError(error: unknown): boolean {
  if (!(error instanceof SyntaxError) || !("status" in error)) {
    return false;
  }

  return error.status === 400 && "body" in error;
}

export const errorHandler: ErrorRequestHandler = (
  error,
  _request,
  response,
  _next
) => {
  if (error instanceof ZodError) {
    response.status(400).json({
      status: "error",
      error: {
        code: "VALIDATION_ERROR",
        message: "The request contains invalid data.",
        details: error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message
        }))
      }
    });

    return;
  }

  if (isMalformedJsonError(error)) {
    response.status(400).json({
      status: "error",
      error: {
        code: "INVALID_JSON",
        message: "The request body contains invalid JSON."
      }
    });

    return;
  }

  if (error instanceof AppError) {
    const errorResponse: {
      status: "error";
      error: {
        code: string;
        message: string;
        details?: unknown;
      };
    } = {
      status: "error",
      error: {
        code: error.code,
        message: error.message
      }
    };

    if (error.details !== undefined) {
      errorResponse.error.details = error.details;
    }

    response.status(error.statusCode).json(errorResponse);
    return;
  }

  if (isDatabaseError(error)) {
    if (error.code === "23505") {
      response.status(409).json({
        status: "error",
        error: {
          code: "RESOURCE_CONFLICT",
          message: "A record with the same unique value already exists."
        }
      });

      return;
    }

    if (error.code === "23503") {
      response.status(409).json({
        status: "error",
        error: {
          code: "RELATED_RESOURCE_CONFLICT",
          message: "The requested operation conflicts with a related record."
        }
      });

      return;
    }
  }

  console.error("Unexpected API error:", error);

  response.status(500).json({
    status: "error",
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: "An unexpected error occurred."
    }
  });
};
