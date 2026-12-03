/**
 * Validates incoming roadmap data before it reaches application logic or the database.
 * Keeping request schemas in one place makes API validation consistent and reusable.
 */

import { z } from "zod";

const dateOnlySchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Expected a date in YYYY-MM-DD format.")
  .refine((value) => {
    const [year, month, day] = value.split("-").map(Number);
    const parsedDate = new Date(Date.UTC(year, month - 1, day));

    return (
      parsedDate.getUTCFullYear() === year &&
      parsedDate.getUTCMonth() === month - 1 &&
      parsedDate.getUTCDate() === day
    );
  }, "Expected a valid calendar date.");

export const roadmapStatusSchema = z.enum([
  "active",
  "archived",
  "completed"
]);

export const taskStatusSchema = z.enum([
  "not_started",
  "in_progress",
  "completed"
]);

export const taskPrioritySchema = z.enum([
  "low",
  "medium",
  "high"
]);

const nonEmptyTitleSchema = z
  .string()
  .trim()
  .min(1, "Title cannot be empty.")
  .max(120, "Title cannot exceed 120 characters.");

const descriptionSchema = z
  .string()
  .trim()
  .max(2_000, "Description cannot exceed 2,000 characters.");

const positionSchema = z.number().int().min(0);

export const createSubtaskSchema = z.object({
  title: nonEmptyTitleSchema,
  position: positionSchema.default(0),
  status: taskStatusSchema.default("not_started")
});

export const updateSubtaskSchema = z.object({
  title: nonEmptyTitleSchema.optional(),
  position: positionSchema.optional(),
  status: taskStatusSchema.optional()
}).refine((changes) => Object.keys(changes).length > 0, {
  message: "Provide at least one field to update."
});

export const createTaskSchema = z.object({
  title: nonEmptyTitleSchema,
  description: descriptionSchema.default(""),
  status: taskStatusSchema.default("not_started"),
  priority: taskPrioritySchema.default("medium"),
  position: positionSchema.default(0),
  dueDate: dateOnlySchema.nullable().optional(),
  subtasks: z.array(createSubtaskSchema).default([])
});

export const updateTaskSchema = z.object({
  title: nonEmptyTitleSchema.optional(),
  description: descriptionSchema.optional(),
  status: taskStatusSchema.optional(),
  priority: taskPrioritySchema.optional(),
  position: positionSchema.optional(),
  dueDate: dateOnlySchema.nullable().optional()
}).refine((changes) => Object.keys(changes).length > 0, {
  message: "Provide at least one field to update."
});

export const createModuleSchema = z.object({
  title: nonEmptyTitleSchema,
  description: descriptionSchema.default(""),
  position: positionSchema.default(0),
  completionCriteria: descriptionSchema.nullable().optional(),
  tasks: z.array(createTaskSchema).default([])
});

export const updateModuleSchema = z.object({
  title: nonEmptyTitleSchema.optional(),
  description: descriptionSchema.optional(),
  position: positionSchema.optional(),
  completionCriteria: descriptionSchema.nullable().optional()
}).refine((changes) => Object.keys(changes).length > 0, {
  message: "Provide at least one field to update."
});

export const createPhaseSchema = z.object({
  title: nonEmptyTitleSchema,
  description: descriptionSchema.default(""),
  position: positionSchema.default(0),
  modules: z.array(createModuleSchema).default([])
});

export const updatePhaseSchema = z.object({
  title: nonEmptyTitleSchema.optional(),
  description: descriptionSchema.optional(),
  position: positionSchema.optional()
}).refine((changes) => Object.keys(changes).length > 0, {
  message: "Provide at least one field to update."
});

export const createRoadmapSchema = z.object({
  title: nonEmptyTitleSchema,
  description: descriptionSchema.default(""),
  category: z.string().trim().min(1).max(80).default("General"),
  status: roadmapStatusSchema.default("active"),
  startDate: dateOnlySchema.nullable().optional(),
  targetDate: dateOnlySchema.nullable().optional(),
  phases: z.array(createPhaseSchema).default([])
}).superRefine((roadmap, context) => {
  if (
    roadmap.startDate &&
    roadmap.targetDate &&
    roadmap.targetDate < roadmap.startDate
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["targetDate"],
      message: "Target date cannot be earlier than the start date."
    });
  }
});

export const updateRoadmapSchema = z.object({
  title: nonEmptyTitleSchema.optional(),
  description: descriptionSchema.optional(),
  category: z.string().trim().min(1).max(80).optional(),
  status: roadmapStatusSchema.optional(),
  startDate: dateOnlySchema.nullable().optional(),
  targetDate: dateOnlySchema.nullable().optional()
}).refine((changes) => Object.keys(changes).length > 0, {
  message: "Provide at least one field to update."
}).superRefine((changes, context) => {
  if (
    changes.startDate &&
    changes.targetDate &&
    changes.targetDate < changes.startDate
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["targetDate"],
      message: "Target date cannot be earlier than the start date."
    });
  }
});

export const roadmapIdParamsSchema = z.object({
  roadmapId: z.string().uuid()
});

export const phaseIdParamsSchema = z.object({
  phaseId: z.string().uuid()
});

export const moduleIdParamsSchema = z.object({
  moduleId: z.string().uuid()
});

export const taskIdParamsSchema = z.object({
  taskId: z.string().uuid()
});

export const subtaskIdParamsSchema = z.object({
  subtaskId: z.string().uuid()
});

export const reorderItemsSchema = z.object({
  itemIds: z.array(z.string().uuid()).min(1)
    .refine((itemIds) => new Set(itemIds).size === itemIds.length, {
      message: "Item IDs must be unique."
    })
});

export type CreateRoadmapInput = z.infer<typeof createRoadmapSchema>;
export type UpdateRoadmapInput = z.infer<typeof updateRoadmapSchema>;
export type CreatePhaseInput = z.infer<typeof createPhaseSchema>;
export type UpdatePhaseInput = z.infer<typeof updatePhaseSchema>;
export type CreateModuleInput = z.infer<typeof createModuleSchema>;
export type UpdateModuleInput = z.infer<typeof updateModuleSchema>;
export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
export type CreateSubtaskInput = z.infer<typeof createSubtaskSchema>;
export type UpdateSubtaskInput = z.infer<typeof updateSubtaskSchema>;
