/**
 * Roadmap Progress Helpers
 *
 * Calculates task, module, phase, and roadmap progress from the roadmap tree.
 * Keeping these calculations in one place prevents UI components from duplicating rules.
 */

import type {
  Roadmap,
  RoadmapModule,
  RoadmapPhase,
  RoadmapTask,
  TaskStatus,
} from '../types/roadmap';

export interface ProgressSummary {
  completed: number;
  total: number;
  percentage: number;
}

/**
 * Returns a task's effective status.
 * When subtasks exist, their statuses determine the parent task's status.
 */
export function getTaskStatus(task: RoadmapTask): TaskStatus {
  if (task.subtasks.length === 0) {
    return task.status;
  }

  const completedSubtasks = task.subtasks.filter((subtask) => {
    return subtask.status === 'completed';
  }).length;

  if (completedSubtasks === task.subtasks.length) {
    return 'completed';
  }

  if (completedSubtasks === 0) {
    const allNotStarted = task.subtasks.every((subtask) => {
      return subtask.status === 'not_started';
    });

    return allNotStarted ? 'not_started' : 'in_progress';
  }

  return 'in_progress';
}

/**
 * Counts a task as one unit when it has no subtasks.
 * Otherwise, each subtask becomes one progress unit to avoid double counting.
 */
function getTaskProgress(task: RoadmapTask): ProgressSummary {
  if (task.subtasks.length === 0) {
    const isComplete = task.status === 'completed';

    return {
      completed: isComplete ? 1 : 0,
      total: 1,
      percentage: isComplete ? 100 : 0,
    };
  }

  const completedSubtasks = task.subtasks.filter((subtask) => {
    return subtask.status === 'completed';
  }).length;

  return createProgressSummary(completedSubtasks, task.subtasks.length);
}

function getModuleProgress(module: RoadmapModule): ProgressSummary {
  const taskProgress = module.tasks.map(getTaskProgress);

  return combineProgress(taskProgress);
}

function getPhaseProgress(phase: RoadmapPhase): ProgressSummary {
  const moduleProgress = phase.modules.map(getModuleProgress);

  return combineProgress(moduleProgress);
}

/**
 * Calculates progress for the complete roadmap using its lowest-level work items.
 */
export function getRoadmapProgress(roadmap: Roadmap): ProgressSummary {
  const phaseProgress = roadmap.phases.map(getPhaseProgress);

  return combineProgress(phaseProgress);
}

export function getPhaseProgressSummary(phase: RoadmapPhase): ProgressSummary {
  return getPhaseProgress(phase);
}

export function getModuleProgressSummary(module: RoadmapModule): ProgressSummary {
  return getModuleProgress(module);
}

function combineProgress(summaries: ProgressSummary[]): ProgressSummary {
  const completed = summaries.reduce((total, summary) => {
    return total + summary.completed;
  }, 0);

  const total = summaries.reduce((count, summary) => {
    return count + summary.total;
  }, 0);

  return createProgressSummary(completed, total);
}

function createProgressSummary(completed: number, total: number): ProgressSummary {
  const percentage = total === 0
    ? 0
    : Math.round((completed / total) * 100);

  return {
    completed,
    total,
    percentage,
  };
}
