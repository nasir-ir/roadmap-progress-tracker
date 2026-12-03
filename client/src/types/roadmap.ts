/**
 * Roadmap Domain Types
 *
 * Defines the application-level structure for user-owned roadmaps.
 * These types describe the product's data independently of localStorage or a database.
 */

export type RoadmapStatus = 'active' | 'archived' | 'completed';

export type TaskStatus = 'not_started' | 'in_progress' | 'completed';

export type TaskPriority = 'low' | 'medium' | 'high';

export interface Roadmap {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: string;
  status: RoadmapStatus;
  startDate: string | null;
  targetDate: string | null;
  createdAt: string;
  updatedAt: string;
  phases: RoadmapPhase[];
}

export interface RoadmapPhase {
  id: string;
  title: string;
  description: string;
  position: number;
  modules: RoadmapModule[];
}

export interface RoadmapModule {
  id: string;
  title: string;
  description: string;
  position: number;
  completionCriteria: string | null;
  tasks: RoadmapTask[];
}

export interface RoadmapTask {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  position: number;
  dueDate: string | null;
  completedAt: string | null;
  subtasks: RoadmapSubtask[];
}

export interface RoadmapSubtask {
  id: string;
  title: string;
  position: number;
  status: TaskStatus;
  completedAt: string | null;
}
