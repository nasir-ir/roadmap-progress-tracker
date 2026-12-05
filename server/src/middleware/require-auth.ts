/**
 * Resolves the Better Auth session for protected API requests.
 * The authenticated user ID is stored in response locals so controllers never trust client-supplied ownership IDs.
 */

import type { RequestHandler } from "express";
import { fromNodeHeaders } from "better-auth/node";

import { auth } from "../auth/auth.js";
import { AppError } from "../errors/app-error.js";

export const requireAuth: RequestHandler = async (_request, response, next) => {
  try {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(_request.headers)
    });

    if (!session) {
      throw new AppError("You must be signed in to access this resource.", 401, "UNAUTHENTICATED");
    }

    response.locals.userId = session.user.id;
    next();
  } catch (error) {
    next(error);
  }
};
