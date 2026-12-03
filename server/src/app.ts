/**
 * Creates the Express application and registers its HTTP routes.
 * Keeping app configuration separate from server startup makes it easier to test.
 */

import express from "express";

const app = express();

app.use(express.json());

app.get("/health", (_request, response) => {
  response.status(200).json({
    status: "ok",
    service: "roadmap-progress-tracker-api"
  });
});

export default app;
