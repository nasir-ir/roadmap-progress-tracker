/**
 * Defines protected roadmap collection and item endpoints.
 * Authentication is applied to the entire router so every roadmap operation has a verified owner.
 */

import { Router } from "express";

import { requireAuth } from "../middleware/require-auth.js";
import {
  createRoadmap,
  deleteRoadmap,
  getRoadmap,
  listRoadmaps,
  replaceRoadmap,
  updateRoadmapDetails
} from "../controllers/roadmap.controller.js";

const roadmapRouter = Router();

roadmapRouter.use(requireAuth);

roadmapRouter.get("/", listRoadmaps);
roadmapRouter.post("/", createRoadmap);
roadmapRouter.get("/:roadmapId", getRoadmap);
roadmapRouter.put("/:roadmapId", replaceRoadmap);
roadmapRouter.patch("/:roadmapId", updateRoadmapDetails);
roadmapRouter.delete("/:roadmapId", deleteRoadmap);

export default roadmapRouter;
