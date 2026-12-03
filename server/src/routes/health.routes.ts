/**
 * Defines API and database health-check endpoints.
 * Routes connect URLs to controllers while keeping HTTP handling out of this file.
 */

import { Router } from "express";

import {
  getApiHealth,
  getDatabaseHealth
} from "../controllers/health.controller.js";

const healthRouter = Router();

healthRouter.get("/", getApiHealth);
healthRouter.get("/database", getDatabaseHealth);

export default healthRouter;
