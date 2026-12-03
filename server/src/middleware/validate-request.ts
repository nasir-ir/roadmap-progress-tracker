/**
 * Validates request bodies, URL parameters, and query strings with Zod schemas.
 * Parsed values are stored in response locals so controllers can use validated input consistently.
 */

import type { RequestHandler } from "express";
import type { ZodType } from "zod";

type RequestSource = "body" | "params" | "query";

export function validateRequest(
  schema: ZodType,
  source: RequestSource
): RequestHandler {
  return (request, response, next) => {
    const input = request[source];
    const result = schema.safeParse(input);

    if (!result.success) {
      next(result.error);
      return;
    }

    response.locals.validated ??= {};
    response.locals.validated[source] = result.data;

    next();
  };
}
