/**
 * Validates and replaces incoming request bodies with their parsed Zod values.
 * Routes can then work with normalized, type-safe data instead of raw client input.
 */

import type { RequestHandler } from "express";
import type { ZodType } from "zod";

export function validateBody(schema: ZodType): RequestHandler {
  return (request, _response, next) => {
    const result = schema.safeParse(request.body);

    if (!result.success) {
      next(result.error);
      return;
    }

    request.body = result.data;
    next();
  };
}
