/**
 * Creates the Express application and registers its middleware and route groups.
 * Keeping application setup separate from endpoint definitions makes the API easier to extend and test.
 */

import express from "express";

import { errorHandler } from "./middleware/error-handler.js";
import { notFoundHandler } from "./middleware/not-found.js";
import healthRouter from "./routes/health.routes.js";

const app = express();

app.use(express.json());

// Each route group is mounted under its own URL prefix.
app.use("/health", healthRouter);

// Requests that do not match a route become standard 404 errors.
app.use(notFoundHandler);

// Error handling must be registered after routes and not-found middleware.
app.use(errorHandler);

export default app;
