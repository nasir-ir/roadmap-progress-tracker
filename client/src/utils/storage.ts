export const STORAGE_KEY = 'project-nova-tracker-v1';

export interface ProgressState {
  topics: Record<string, boolean>;
  features: Record<number, boolean[]>;
  dsa: Record<number, boolean>;
  notes: Record<string, string>;
  completionDates: Record<string, string>;
}

export const emptyProgress: ProgressState = {
  topics: {},
  features: {},
  dsa: {},
  notes: {},
  completionDates: {},
};

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress;
    const saved = JSON.parse(raw) as Partial<ProgressState>;
    return {
      topics: saved.topics ?? {},
      features: saved.features ?? {},
      dsa: saved.dsa ?? {},
      notes: saved.notes ?? {},
      completionDates: saved.completionDates ?? {},
    };
  } catch {
    return emptyProgress;
  }
}

export function saveProgress(progress: ProgressState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}
