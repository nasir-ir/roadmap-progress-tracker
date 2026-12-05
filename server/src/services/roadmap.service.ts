/**
 * Persists complete roadmap trees for authenticated users.
 * Each roadmap write is transactional, and every lookup or mutation is scoped to the session owner.
 */

import { and, asc, eq, inArray } from "drizzle-orm";

import { db } from "../db/client.js";
import {
  roadmaps,
  roadmapPhases,
  roadmapModules,
  roadmapTasks,
  roadmapSubtasks
} from "../db/schema.js";
import { AppError } from "../errors/app-error.js";
import type { RoadmapTreeInput } from "../validators/roadmap.schema.js";

type DatabaseClient = typeof db;

async function getRoadmapTree(
  database: DatabaseClient,
  roadmapId: string,
  userId: string
) {
  const [roadmap] = await database
    .select()
    .from(roadmaps)
    .where(and(eq(roadmaps.id, roadmapId), eq(roadmaps.userId, userId)))
    .limit(1);

  if (!roadmap) {
    throw new AppError("Roadmap not found.", 404, "ROADMAP_NOT_FOUND");
  }

  const phases = await database
    .select()
    .from(roadmapPhases)
    .where(eq(roadmapPhases.roadmapId, roadmapId))
    .orderBy(asc(roadmapPhases.position));

  const phaseIds = phases.map((phase) => phase.id);
  const modules = phaseIds.length
    ? await database
        .select()
        .from(roadmapModules)
        .where(inArray(roadmapModules.phaseId, phaseIds))
        .orderBy(asc(roadmapModules.position))
    : [];

  const moduleIds = modules.map((module) => module.id);
  const tasks = moduleIds.length
    ? await database
        .select()
        .from(roadmapTasks)
        .where(inArray(roadmapTasks.moduleId, moduleIds))
        .orderBy(asc(roadmapTasks.position))
    : [];

  const taskIds = tasks.map((task) => task.id);
  const subtasks = taskIds.length
    ? await database
        .select()
        .from(roadmapSubtasks)
        .where(inArray(roadmapSubtasks.taskId, taskIds))
        .orderBy(asc(roadmapSubtasks.position))
    : [];

  const subtasksByTask = new Map<string, typeof subtasks>();
  for (const subtask of subtasks) {
    const existing = subtasksByTask.get(subtask.taskId) ?? [];
    existing.push(subtask);
    subtasksByTask.set(subtask.taskId, existing);
  }

  const tasksByModule = new Map<string, typeof tasks>();
  for (const task of tasks) {
    const existing = tasksByModule.get(task.moduleId) ?? [];
    existing.push(task);
    tasksByModule.set(task.moduleId, existing);
  }

  const modulesByPhase = new Map<string, typeof modules>();
  for (const module of modules) {
    const existing = modulesByPhase.get(module.phaseId) ?? [];
    existing.push(module);
    modulesByPhase.set(module.phaseId, existing);
  }

  return {
    id: roadmap.id,
    userId: roadmap.userId,
    title: roadmap.title,
    description: roadmap.description,
    category: roadmap.category,
    status: roadmap.status,
    startDate: roadmap.startDate,
    targetDate: roadmap.targetDate,
    createdAt: roadmap.createdAt,
    updatedAt: roadmap.updatedAt,
    phases: phases.map((phase) => ({
      id: phase.id,
      title: phase.title,
      description: phase.description,
      position: phase.position,
      modules: (modulesByPhase.get(phase.id) ?? []).map((module) => ({
        id: module.id,
        title: module.title,
        description: module.description,
        position: module.position,
        completionCriteria: module.completionCriteria,
        tasks: (tasksByModule.get(module.id) ?? []).map((task) => ({
          id: task.id,
          title: task.title,
          description: task.description,
          status: task.status,
          priority: task.priority,
          position: task.position,
          dueDate: task.dueDate,
          completedAt: task.completedAt,
          subtasks: subtasksByTask.get(task.id) ?? []
        })).map((task) => ({
          ...task,
          subtasks: task.subtasks.map((subtask) => ({
            id: subtask.id,
            title: subtask.title,
            position: subtask.position,
            status: subtask.status,
            completedAt: subtask.completedAt
          }))
        }))
      }))
    }))
  };
}

async function insertRoadmapChildren(
  transaction: Parameters<Parameters<typeof db.transaction>[0]>[0],
  roadmapId: string,
  phases: RoadmapTreeInput["phases"]
): Promise<void> {
  for (const phase of phases) {
    await transaction.insert(roadmapPhases).values({
      id: phase.id,
      roadmapId,
      title: phase.title,
      description: phase.description,
      position: phase.position
    });

    for (const module of phase.modules) {
      await transaction.insert(roadmapModules).values({
        id: module.id,
        phaseId: phase.id,
        title: module.title,
        description: module.description,
        position: module.position,
        completionCriteria: module.completionCriteria
      });

      for (const task of module.tasks) {
        await transaction.insert(roadmapTasks).values({
          id: task.id,
          moduleId: module.id,
          title: task.title,
          description: task.description,
          status: task.status,
          priority: task.priority,
          position: task.position,
          dueDate: task.dueDate,
          completedAt: task.completedAt
        });

        if (task.subtasks.length > 0) {
          await transaction.insert(roadmapSubtasks).values(
            task.subtasks.map((subtask) => ({
              id: subtask.id,
              taskId: task.id,
              title: subtask.title,
              position: subtask.position,
              status: subtask.status,
              completedAt: subtask.completedAt
            }))
          );
        }
      }
    }
  }
}

export async function listUserRoadmaps(userId: string) {
  const userRoadmaps = await db
    .select({ id: roadmaps.id })
    .from(roadmaps)
    .where(eq(roadmaps.userId, userId))
    .orderBy(asc(roadmaps.createdAt));

  const roadmapTrees = [];
  for (const roadmap of userRoadmaps) {
    roadmapTrees.push(await getRoadmapTree(db, roadmap.id, userId));
  }

  return roadmapTrees;
}

export async function getUserRoadmap(roadmapId: string, userId: string) {
  return getRoadmapTree(db, roadmapId, userId);
}

export async function createUserRoadmap(input: RoadmapTreeInput, userId: string) {
  await db.transaction(async (transaction) => {
    await transaction.insert(roadmaps).values({
      id: input.id,
      userId,
      title: input.title,
      description: input.description,
      category: input.category,
      status: input.status,
      startDate: input.startDate,
      targetDate: input.targetDate
    });

    await insertRoadmapChildren(transaction, input.id, input.phases);
  });

  return getRoadmapTree(db, input.id, userId);
}

export async function replaceUserRoadmap(
  roadmapId: string,
  input: RoadmapTreeInput,
  userId: string
) {
  if (input.id !== roadmapId) {
    throw new AppError("The roadmap ID in the URL and request body must match.", 400, "ROADMAP_ID_MISMATCH");
  }

  await db.transaction(async (transaction) => {
    const [existingRoadmap] = await transaction
      .select({ id: roadmaps.id })
      .from(roadmaps)
      .where(and(eq(roadmaps.id, roadmapId), eq(roadmaps.userId, userId)))
      .limit(1);

    if (!existingRoadmap) {
      throw new AppError("Roadmap not found.", 404, "ROADMAP_NOT_FOUND");
    }

    await transaction
      .update(roadmaps)
      .set({
        title: input.title,
        description: input.description,
        category: input.category,
        status: input.status,
        startDate: input.startDate,
        targetDate: input.targetDate,
        updatedAt: new Date().toISOString()
      })
      .where(eq(roadmaps.id, roadmapId));

    await transaction
      .delete(roadmapPhases)
      .where(eq(roadmapPhases.roadmapId, roadmapId));

    await insertRoadmapChildren(transaction, roadmapId, input.phases);
  });

  return getRoadmapTree(db, roadmapId, userId);
}

export async function updateUserRoadmapDetails(
  roadmapId: string,
  changes: Partial<Pick<RoadmapTreeInput, "title" | "description" | "category" | "status" | "startDate" | "targetDate">>,
  userId: string
) {
  const [updatedRoadmap] = await db
    .update(roadmaps)
    .set({
      ...changes,
      updatedAt: new Date().toISOString()
    })
    .where(and(eq(roadmaps.id, roadmapId), eq(roadmaps.userId, userId)))
    .returning({ id: roadmaps.id });

  if (!updatedRoadmap) {
    throw new AppError("Roadmap not found.", 404, "ROADMAP_NOT_FOUND");
  }

  return getRoadmapTree(db, roadmapId, userId);
}

export async function deleteUserRoadmap(roadmapId: string, userId: string): Promise<void> {
  const [deletedRoadmap] = await db
    .delete(roadmaps)
    .where(and(eq(roadmaps.id, roadmapId), eq(roadmaps.userId, userId)))
    .returning({ id: roadmaps.id });

  if (!deletedRoadmap) {
    throw new AppError("Roadmap not found.", 404, "ROADMAP_NOT_FOUND");
  }
}
