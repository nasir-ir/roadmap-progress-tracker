/**
 * Browser Storage
 *
 * Defines the shape of saved learning progress and reads/writes it in localStorage.
 * Keeping storage code here means UI components do not need to know how persistence works.
 */

// Keep this key unchanged so progress saved by the earlier app version is preserved.
export const STORAGE_KEY = 'project-nova-tracker-v1';

export interface ProgressState {
  topics: Record<string, boolean>;
  features: Record<number, boolean[]>;
  dsa: Record<number, boolean>;
  notes: Record<string, string>;
  completionDates: Record<string, string>;
}

// A fresh progress object is used when a user has not saved anything yet.
export const emptyProgress: ProgressState = {
  topics: {},
  features: {},
  dsa: {},
  notes: {},
  completionDates: {},
};

/**
 * Loads saved progress from the current browser.
 *
 * The saved object may come from an older app version, so missing fields
 * are filled with empty objects to keep the rest of the app predictable.
 */
export function loadProgress(): ProgressState {
  try {
    const savedJson = localStorage.getItem(STORAGE_KEY);

    if (!savedJson) {
      return emptyProgress;
    }

    const savedProgress = JSON.parse(savedJson) as Partial<ProgressState>;

    return {
      topics: savedProgress.topics ?? {},
      features: savedProgress.features ?? {},
      dsa: savedProgress.dsa ?? {},
      notes: savedProgress.notes ?? {},
      completionDates: savedProgress.completionDates ?? {},
    };
  } catch {
    // Invalid or unavailable browser storage should not prevent the app from opening.
    return emptyProgress;
  }
}

/**
 * Saves the latest progress snapshot to the current browser.
 */
export function saveProgress(progress: ProgressState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}
