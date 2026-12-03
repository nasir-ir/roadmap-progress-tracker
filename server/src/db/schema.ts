/**
 * Defines the PostgreSQL tables for authentication and user-owned roadmaps.
 * Better Auth shares the users table with roadmap ownership instead of maintaining a separate account store.
 */

import {
  boolean,
  date,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid
} from "drizzle-orm/pg-core";

export const roadmapStatus = pgEnum("roadmap_status", [
  "active",
  "archived",
  "completed"
]);

export const taskStatus = pgEnum("task_status", [
  "not_started",
  "in_progress",
  "completed"
]);

export const taskPriority = pgEnum("task_priority", [
  "low",
  "medium",
  "high"
]);

const createdAtColumn = () => {
  return timestamp("created_at", {
    withTimezone: true,
    mode: "string"
  }).notNull().defaultNow();
};

const updatedAtColumn = () => {
  return timestamp("updated_at", {
    withTimezone: true,
    mode: "string"
  }).notNull().defaultNow();
};

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull(),
  displayName: text("display_name").notNull().default(""),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  createdAt: createdAtColumn(),
  updatedAt: updatedAtColumn()
}, (table) => [
  uniqueIndex("users_email_unique").on(table.email)
]);

export const sessions = pgTable("sessions", {
  id: uuid("id").defaultRandom().primaryKey(),
  expiresAt: timestamp("expires_at", {
    withTimezone: true,
    mode: "string"
  }).notNull(),
  token: text("token").notNull(),
  createdAt: createdAtColumn(),
  updatedAt: updatedAtColumn(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" })
}, (table) => [
  uniqueIndex("sessions_token_unique").on(table.token),
  index("sessions_user_id_idx").on(table.userId)
]);

export const accounts = pgTable("accounts", {
  id: uuid("id").defaultRandom().primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at", {
    withTimezone: true,
    mode: "string"
  }),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at", {
    withTimezone: true,
    mode: "string"
  }),
  scope: text("scope"),
  password: text("password"),
  createdAt: createdAtColumn(),
  updatedAt: updatedAtColumn()
}, (table) => [
  index("accounts_user_id_idx").on(table.userId)
]);

export const verifications = pgTable("verifications", {
  id: uuid("id").defaultRandom().primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at", {
    withTimezone: true,
    mode: "string"
  }).notNull(),
  createdAt: createdAtColumn(),
  updatedAt: updatedAtColumn()
}, (table) => [
  index("verifications_identifier_idx").on(table.identifier)
]);

export const roadmaps = pgTable("roadmaps", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  category: text("category").notNull().default("General"),
  status: roadmapStatus("status").notNull().default("active"),
  startDate: date("start_date", { mode: "string" }),
  targetDate: date("target_date", { mode: "string" }),
  createdAt: createdAtColumn(),
  updatedAt: updatedAtColumn()
}, (table) => [
  index("roadmaps_user_id_idx").on(table.userId)
]);

export const roadmapPhases = pgTable("roadmap_phases", {
  id: uuid("id").defaultRandom().primaryKey(),
  roadmapId: uuid("roadmap_id")
    .notNull()
    .references(() => roadmaps.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  position: integer("position").notNull().default(0)
}, (table) => [
  index("roadmap_phases_roadmap_id_idx").on(table.roadmapId)
]);

export const roadmapModules = pgTable("roadmap_modules", {
  id: uuid("id").defaultRandom().primaryKey(),
  phaseId: uuid("phase_id")
    .notNull()
    .references(() => roadmapPhases.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  position: integer("position").notNull().default(0),
  completionCriteria: text("completion_criteria")
}, (table) => [
  index("roadmap_modules_phase_id_idx").on(table.phaseId)
]);

export const roadmapTasks = pgTable("roadmap_tasks", {
  id: uuid("id").defaultRandom().primaryKey(),
  moduleId: uuid("module_id")
    .notNull()
    .references(() => roadmapModules.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  status: taskStatus("status").notNull().default("not_started"),
  priority: taskPriority("priority").notNull().default("medium"),
  position: integer("position").notNull().default(0),
  dueDate: date("due_date", { mode: "string" }),
  completedAt: timestamp("completed_at", {
    withTimezone: true,
    mode: "string"
  })
}, (table) => [
  index("roadmap_tasks_module_id_idx").on(table.moduleId)
]);

export const roadmapSubtasks = pgTable("roadmap_subtasks", {
  id: uuid("id").defaultRandom().primaryKey(),
  taskId: uuid("task_id")
    .notNull()
    .references(() => roadmapTasks.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  position: integer("position").notNull().default(0),
  status: taskStatus("status").notNull().default("not_started"),
  completedAt: timestamp("completed_at", {
    withTimezone: true,
    mode: "string"
  })
}, (table) => [
  index("roadmap_subtasks_task_id_idx").on(table.taskId)
]);
