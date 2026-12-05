/**
 * Validates roadmap API payloads before they reach database services.
 * Client-owned roadmap trees are checked as a complete hierarchy so writes remain predictable and consistent.
 */

import { z } from "zod";

const uuidSchema = z.string().uuid();
const dateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Expected a date in YYYY-MM-DD format.");
const timestampSchema = z.string().datetime({ offset: true }).nullable();

const taskStatusSchema = z.enum(["not_started", "in_progress", "completed"]);
const taskPrioritySchema = z.enum(["low", "medium", "high"]);

const subtaskSchema = z.object({
  id: uuidSchema,
  title: z.string().trim().min(1).max(200),
  position: z.number().int().min(0),
  status: taskStatusSchema,
  completedAt: timestampSchema
});

const taskSchema = z.object({
  id: uuidSchema,
  title: z.string().trim().min(1).max(200),
  description: z.string().max(5000).default(""),
  status: taskStatusSchema,
  priority: taskPrioritySchema,
  position: z.number().int().min(0),
  dueDate: dateSchema.nullable(),
  completedAt: timestampSchema,
  subtasks: z.array(subtaskSchema).default([])
});

const moduleSchema = z.object({
  id: uuidSchema,
  title: z.string().trim().min(1).max(200),
  description: z.string().max(5000).default(""),
  position: z.number().int().min(0),
  completionCriteria: z.string().max(5000).nullable(),
  tasks: z.array(taskSchema).default([])
});

const phaseSchema = z.object({
  id: uuidSchema,
  title: z.string().trim().min(1).max(200),
  description: z.string().max(5000).default(""),
  position: z.number().int().min(0),
  modules: z.array(moduleSchema).default([])
});

export const roadmapTreeSchema = z.object({
  id: uuidSchema,
  title: z.string().trim().min(1).max(160),
  description: z.string().max(5000).default(""),
  category: z.string().trim().min(1).max(100).default("General"),
  status: z.enum(["active", "archived", "completed"]).default("active"),
  startDate: dateSchema.nullable().default(null),
  targetDate: dateSchema.nullable().default(null),
  phases: z.array(phaseSchema).default([])
});

export const createRoadmapSchema = roadmapTreeSchema;

export const updateRoadmapSchema = roadmapTreeSchema;

export const updateRoadmapDetailsSchema = roadmapTreeSchema
  .pick({
    title: true,
    description: true,
    category: true,
    status: true,
    startDate: true,
    targetDate: true
  })
  .partial()
  .refine((value) => Object.keys(value).length > 0, {
    message: "Provide at least one roadmap field to update."
  });

export type RoadmapTreeInput = z.infer<typeof roadmapTreeSchema>;
