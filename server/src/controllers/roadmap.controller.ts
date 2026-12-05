/**
 * Handles HTTP requests for roadmap collection and item endpoints.
 * Controllers validate ownership context and delegate all persistence work to the roadmap service.
 */

import type { Request, RequestHandler } from "express";

import { AppError } from "../errors/app-error.js";

import {
  createUserRoadmap,
  deleteUserRoadmap,
  getUserRoadmap,
  listUserRoadmaps,
  replaceUserRoadmap,
  updateUserRoadmapDetails
} from "../services/roadmap.service.js";
import {
  createRoadmapSchema,
  updateRoadmapDetailsSchema,
  updateRoadmapSchema
} from "../validators/roadmap.schema.js";

function getAuthenticatedUserId(response: Parameters<RequestHandler>[1]): string {
  return response.locals.userId as string;
}

function getRoadmapId(request: Request): string {
  const roadmapId = request.params.roadmapId;

  if (typeof roadmapId !== "string") {
    throw new AppError("A valid roadmap ID is required.", 400, "INVALID_ROADMAP_ID");
  }

  return roadmapId;
}

export const listRoadmaps: RequestHandler = async (_request, response) => {
  const roadmaps = await listUserRoadmaps(getAuthenticatedUserId(response));

  response.status(200).json({
    status: "ok",
    data: roadmaps
  });
};

export const getRoadmap: RequestHandler = async (request, response) => {
  const roadmap = await getUserRoadmap(
    getRoadmapId(request),
    getAuthenticatedUserId(response)
  );

  response.status(200).json({
    status: "ok",
    data: roadmap
  });
};

export const createRoadmap: RequestHandler = async (request, response) => {
  const input = createRoadmapSchema.parse(request.body);
  const roadmap = await createUserRoadmap(input, getAuthenticatedUserId(response));

  response.status(201).json({
    status: "ok",
    data: roadmap
  });
};

export const replaceRoadmap: RequestHandler = async (request, response) => {
  const input = updateRoadmapSchema.parse(request.body);
  const roadmap = await replaceUserRoadmap(
    getRoadmapId(request),
    input,
    getAuthenticatedUserId(response)
  );

  response.status(200).json({
    status: "ok",
    data: roadmap
  });
};

export const updateRoadmapDetails: RequestHandler = async (request, response) => {
  const changes = updateRoadmapDetailsSchema.parse(request.body);
  const roadmap = await updateUserRoadmapDetails(
    getRoadmapId(request),
    changes,
    getAuthenticatedUserId(response)
  );

  response.status(200).json({
    status: "ok",
    data: roadmap
  });
};

export const deleteRoadmap: RequestHandler = async (request, response) => {
  await deleteUserRoadmap(
    getRoadmapId(request),
    getAuthenticatedUserId(response)
  );

  response.status(204).send();
};
