/**
 * Roadmap Storage
 *
 * Persists user-created roadmap trees in localStorage.
 * This uses a separate key from the legacy progress tracker so the old data remains safe.
 */

import type { Roadmap } from '../types/roadmap';

export const ROADMAP_STORAGE_KEY = 'roadmap-progress-tracker-roadmaps-v1';

/**
 * Loads saved roadmaps from this browser.
 * Invalid or missing data returns an empty collection instead of blocking the app.
 */
export function loadRoadmaps(): Roadmap[] {
  try {
    const savedRoadmaps = localStorage.getItem(ROADMAP_STORAGE_KEY);

    if (!savedRoadmaps) {
      return [];
    }

    const parsedRoadmaps: unknown = JSON.parse(savedRoadmaps);

    if (!Array.isArray(parsedRoadmaps)) {
      return [];
    }

    return parsedRoadmaps as Roadmap[];
  } catch {
    return [];
  }
}

/**
 * Saves the complete roadmap collection.
 */
export function saveRoadmaps(roadmaps: Roadmap[]): void {
  localStorage.setItem(
    ROADMAP_STORAGE_KEY,
    JSON.stringify(roadmaps),
  );
}
