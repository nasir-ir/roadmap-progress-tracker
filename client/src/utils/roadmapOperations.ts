/**
 * Roadmap Operations
 *
 * Contains immutable operations for creating and editing roadmap data.
 * These functions do not know where roadmaps are stored, so they can be reused
 * with localStorage today and a server API later.
 */

import type {
  Roadmap,
  RoadmapModule,
  RoadmapPhase,
  RoadmapSubtask,
  RoadmapTask,
} from '../types/roadmap';

export type NewRoadmap = Pick<Roadmap, 'userId' | 'title'> &
  Partial<Pick<Roadmap, 'description' | 'category' | 'startDate' | 'targetDate'>>;

export type RoadmapChanges = Partial<
  Pick<Roadmap, 'title' | 'description' | 'category' | 'status' | 'startDate' | 'targetDate'>
>;

export type NewPhase = Pick<RoadmapPhase, 'title'> &
  Partial<Pick<RoadmapPhase, 'description'>>;

export type PhaseChanges = Partial<Pick<RoadmapPhase, 'title' | 'description'>>;

export type NewModule = Pick<RoadmapModule, 'title'> &
  Partial<Pick<RoadmapModule, 'description' | 'completionCriteria'>>;

export type ModuleChanges = Partial<
  Pick<RoadmapModule, 'title' | 'description' | 'completionCriteria'>
>;

export type NewTask = Pick<RoadmapTask, 'title'> &
  Partial<Pick<RoadmapTask, 'description' | 'status' | 'priority' | 'dueDate'>>;

export type TaskChanges = Partial<
  Pick<RoadmapTask, 'title' | 'description' | 'status' | 'priority' | 'dueDate'>
>;

export type NewSubtask = Pick<RoadmapSubtask, 'title'>;

export type SubtaskChanges = Partial<Pick<RoadmapSubtask, 'title' | 'status'>>;

function createId(): string {
  return crypto.randomUUID();
}

function getCurrentTimestamp(): string {
  return new Date().toISOString();
}

function updateRoadmapTimestamp(roadmap: Roadmap): Roadmap {
  return {
    ...roadmap,
    updatedAt: getCurrentTimestamp(),
  };
}

function updatePhase(
  roadmap: Roadmap,
  phaseId: string,
  update: (phase: RoadmapPhase) => RoadmapPhase,
): Roadmap {
  const phases = roadmap.phases.map((phase) => {
    return phase.id === phaseId ? update(phase) : phase;
  });

  return updateRoadmapTimestamp({
    ...roadmap,
    phases,
  });
}

function updateModule(
  roadmap: Roadmap,
  phaseId: string,
  moduleId: string,
  update: (module: RoadmapModule) => RoadmapModule,
): Roadmap {
  return updatePhase(roadmap, phaseId, (phase) => {
    const modules = phase.modules.map((module) => {
      return module.id === moduleId ? update(module) : module;
    });

    return {
      ...phase,
      modules,
    };
  });
}

function updateTask(
  roadmap: Roadmap,
  phaseId: string,
  moduleId: string,
  taskId: string,
  update: (task: RoadmapTask) => RoadmapTask,
): Roadmap {
  return updateModule(roadmap, phaseId, moduleId, (module) => {
    const tasks = module.tasks.map((task) => {
      return task.id === taskId ? update(task) : task;
    });

    return {
      ...module,
      tasks,
    };
  });
}

function reorderItems<T extends { position: number }>(
  items: T[],
  sourceIndex: number,
  destinationIndex: number,
): T[] {
  if (
    sourceIndex < 0 ||
    destinationIndex < 0 ||
    sourceIndex >= items.length ||
    destinationIndex >= items.length ||
    sourceIndex === destinationIndex
  ) {
    return items;
  }

  const reorderedItems = [...items];
  const [movedItem] = reorderedItems.splice(sourceIndex, 1);

  reorderedItems.splice(destinationIndex, 0, movedItem);

  return reorderedItems.map((item, index) => ({
    ...item,
    position: index,
  }));
}

/**
 * Creates a new roadmap with empty phases and sensible defaults.
 */
export function createRoadmap(input: NewRoadmap): Roadmap {
  const timestamp = getCurrentTimestamp();

  return {
    id: createId(),
    userId: input.userId,
    title: input.title.trim(),
    description: input.description ?? '',
    category: input.category ?? 'General',
    status: 'active',
    startDate: input.startDate ?? null,
    targetDate: input.targetDate ?? null,
    createdAt: timestamp,
    updatedAt: timestamp,
    phases: [],
  };
}

export function updateRoadmap(
  roadmap: Roadmap,
  changes: RoadmapChanges,
): Roadmap {
  return updateRoadmapTimestamp({
    ...roadmap,
    ...changes,
  });
}


/**
 * Adds a newly created roadmap to the user's collection.
 */
export function addRoadmap(
  roadmaps: Roadmap[],
  input: NewRoadmap,
): Roadmap[] {
  const newRoadmap = createRoadmap(input);

  return [...roadmaps, newRoadmap];
}

/**
 * Replaces one roadmap in a collection with its updated version.
 */
export function updateRoadmapInCollection(
  roadmaps: Roadmap[],
  roadmapId: string,
  changes: RoadmapChanges,
): Roadmap[] {
  return roadmaps.map((roadmap) => {
    if (roadmap.id !== roadmapId) {
      return roadmap;
    }

    return updateRoadmap(roadmap, changes);
  });
}

export function deleteRoadmap(roadmaps: Roadmap[], roadmapId: string): Roadmap[] {
  return roadmaps.filter((roadmap) => roadmap.id !== roadmapId);
}

/**
 * Adds a phase at the end of the roadmap.
 */
export function addPhase(roadmap: Roadmap, input: NewPhase): Roadmap {
  const phase: RoadmapPhase = {
    id: createId(),
    title: input.title.trim(),
    description: input.description ?? '',
    position: roadmap.phases.length,
    modules: [],
  };

  return updateRoadmapTimestamp({
    ...roadmap,
    phases: [...roadmap.phases, phase],
  });
}

export function editPhase(
  roadmap: Roadmap,
  phaseId: string,
  changes: PhaseChanges,
): Roadmap {
  return updatePhase(roadmap, phaseId, (phase) => ({
    ...phase,
    ...changes,
  }));
}

export function removePhase(roadmap: Roadmap, phaseId: string): Roadmap {
  const phases = roadmap.phases
    .filter((phase) => phase.id !== phaseId)
    .map((phase, index) => ({
      ...phase,
      position: index,
    }));

  return updateRoadmapTimestamp({
    ...roadmap,
    phases,
  });
}

export function reorderPhases(
  roadmap: Roadmap,
  sourceIndex: number,
  destinationIndex: number,
): Roadmap {
  const phases = reorderItems(
    roadmap.phases,
    sourceIndex,
    destinationIndex,
  );

  return updateRoadmapTimestamp({
    ...roadmap,
    phases,
  });
}

/**
 * Adds a module to a phase.
 */
export function addModule(
  roadmap: Roadmap,
  phaseId: string,
  input: NewModule,
): Roadmap {
  return updatePhase(roadmap, phaseId, (phase) => {
    const module: RoadmapModule = {
      id: createId(),
      title: input.title.trim(),
      description: input.description ?? '',
      completionCriteria: input.completionCriteria ?? null,
      position: phase.modules.length,
      tasks: [],
    };

    return {
      ...phase,
      modules: [...phase.modules, module],
    };
  });
}

export function editModule(
  roadmap: Roadmap,
  phaseId: string,
  moduleId: string,
  changes: ModuleChanges,
): Roadmap {
  return updateModule(roadmap, phaseId, moduleId, (module) => ({
    ...module,
    ...changes,
  }));
}

export function removeModule(
  roadmap: Roadmap,
  phaseId: string,
  moduleId: string,
): Roadmap {
  return updatePhase(roadmap, phaseId, (phase) => {
    const modules = phase.modules
      .filter((module) => module.id !== moduleId)
      .map((module, index) => ({
        ...module,
        position: index,
      }));

    return {
      ...phase,
      modules,
    };
  });
}

export function reorderModules(
  roadmap: Roadmap,
  phaseId: string,
  sourceIndex: number,
  destinationIndex: number,
): Roadmap {
  return updatePhase(roadmap, phaseId, (phase) => ({
    ...phase,
    modules: reorderItems(
      phase.modules,
      sourceIndex,
      destinationIndex,
    ),
  }));
}

/**
 * Adds a task to a module.
 */
export function addTask(
  roadmap: Roadmap,
  phaseId: string,
  moduleId: string,
  input: NewTask,
): Roadmap {
  return updateModule(roadmap, phaseId, moduleId, (module) => {
    const task: RoadmapTask = {
      id: createId(),
      title: input.title.trim(),
      description: input.description ?? '',
      status: input.status ?? 'not_started',
      priority: input.priority ?? 'medium',
      position: module.tasks.length,
      dueDate: input.dueDate ?? null,
      completedAt: input.status === 'completed' ? getCurrentTimestamp() : null,
      subtasks: [],
    };

    return {
      ...module,
      tasks: [...module.tasks, task],
    };
  });
}

export function editTask(
  roadmap: Roadmap,
  phaseId: string,
  moduleId: string,
  taskId: string,
  changes: TaskChanges,
): Roadmap {
  return updateTask(roadmap, phaseId, moduleId, taskId, (task) => {
    const nextStatus = changes.status ?? task.status;
    const statusChanged = changes.status !== undefined &&
      changes.status !== task.status;

    let completedAt = task.completedAt;

    if (statusChanged) {
      completedAt = nextStatus === 'completed'
        ? getCurrentTimestamp()
        : null;
    }

    return {
      ...task,
      ...changes,
      completedAt,
    };
  });
}

export function removeTask(
  roadmap: Roadmap,
  phaseId: string,
  moduleId: string,
  taskId: string,
): Roadmap {
  return updateModule(roadmap, phaseId, moduleId, (module) => {
    const tasks = module.tasks
      .filter((task) => task.id !== taskId)
      .map((task, index) => ({
        ...task,
        position: index,
      }));

    return {
      ...module,
      tasks,
    };
  });
}

export function reorderTasks(
  roadmap: Roadmap,
  phaseId: string,
  moduleId: string,
  sourceIndex: number,
  destinationIndex: number,
): Roadmap {
  return updateModule(roadmap, phaseId, moduleId, (module) => ({
    ...module,
    tasks: reorderItems(
      module.tasks,
      sourceIndex,
      destinationIndex,
    ),
  }));
}

/**
 * Adds a subtask to a task. The task's effective status is derived from its subtasks.
 */
export function addSubtask(
  roadmap: Roadmap,
  phaseId: string,
  moduleId: string,
  taskId: string,
  input: NewSubtask,
): Roadmap {
  return updateTask(roadmap, phaseId, moduleId, taskId, (task) => {
    const subtask: RoadmapSubtask = {
      id: createId(),
      title: input.title.trim(),
      position: task.subtasks.length,
      status: 'not_started',
      completedAt: null,
    };

    return {
      ...task,
      subtasks: [...task.subtasks, subtask],
    };
  });
}

export function editSubtask(
  roadmap: Roadmap,
  phaseId: string,
  moduleId: string,
  taskId: string,
  subtaskId: string,
  changes: SubtaskChanges,
): Roadmap {
  return updateTask(roadmap, phaseId, moduleId, taskId, (task) => {
    const subtasks = task.subtasks.map((subtask) => {
      if (subtask.id !== subtaskId) {
        return subtask;
      }

      const nextStatus = changes.status ?? subtask.status;
      const statusChanged = changes.status !== undefined &&
        changes.status !== subtask.status;

      let completedAt = subtask.completedAt;

      if (statusChanged) {
        completedAt = nextStatus === 'completed'
          ? getCurrentTimestamp()
          : null;
      }

      return {
        ...subtask,
        ...changes,
        completedAt,
      };
    });

    return {
      ...task,
      subtasks,
    };
  });
}

export function removeSubtask(
  roadmap: Roadmap,
  phaseId: string,
  moduleId: string,
  taskId: string,
  subtaskId: string,
): Roadmap {
  return updateTask(roadmap, phaseId, moduleId, taskId, (task) => {
    const subtasks = task.subtasks
      .filter((subtask) => subtask.id !== subtaskId)
      .map((subtask, index) => ({
        ...subtask,
        position: index,
      }));

    return {
      ...task,
      subtasks,
    };
  });
}

export function reorderSubtasks(
  roadmap: Roadmap,
  phaseId: string,
  moduleId: string,
  taskId: string,
  sourceIndex: number,
  destinationIndex: number,
): Roadmap {
  return updateTask(roadmap, phaseId, moduleId, taskId, (task) => ({
    ...task,
    subtasks: reorderItems(
      task.subtasks,
      sourceIndex,
      destinationIndex,
    ),
  }));
}
