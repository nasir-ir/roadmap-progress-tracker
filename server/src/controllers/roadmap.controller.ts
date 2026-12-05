/**
 * Handles HTTP requests for roadmap collection and item endpoints.
 * Controllers validate ownership context and delegate all persistence work to the roadmap service.
 */

import type { RequestHandler } from "express";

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

export const listRoadmaps: RequestHandler = async (_request, response) => {
  const roadmaps = await listUserRoadmaps(getAuthenticatedUserId(response));

  response.status(200).json({
    status: "ok",
    data: roadmaps
  });
};

export const getRoadmap: RequestHandler = async (request, response) => {
  const roadmap = await getUserRoadmap(
    request.params.roadmapId,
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
    request.params.roadmapId,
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
    request.params.roadmapId,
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
    request.params.roadmapId,
    getAuthenticatedUserId(response)
  );

  response.status(204).send();
};
