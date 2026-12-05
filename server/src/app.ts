/**
 * Creates the Express application and registers its middleware and route groups.
 * Better Auth handles its own request body before Express's JSON parser consumes the stream.
 */

import express from "express";
import { toNodeHandler } from "better-auth/node";

import { auth } from "./auth/auth.js";
import { errorHandler } from "./middleware/error-handler.js";
import { notFoundHandler } from "./middleware/not-found.js";
import healthRouter from "./routes/health.routes.js";
import roadmapRouter from "./routes/roadmap.routes.js";

const app = express();

// Better Auth must receive the raw request before body-parsing middleware runs.
app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(express.json());

// Each route group is mounted under its own URL prefix.
app.use("/health", healthRouter);
app.use("/api/roadmaps", roadmapRouter);

// Requests that do not match a route become standard 404 errors.
app.use(notFoundHandler);

// Error handling must be registered after routes and not-found middleware.
app.use(errorHandler);

export default app;
