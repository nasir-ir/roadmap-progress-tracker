/**
 * useProgress
 *
 * Owns the app's learning progress and calculates the statistics shown by each page.
 * Components call the returned functions instead of editing saved progress directly.
 */
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { dsa, modules, projects } from '../data/roadmap';
import {
  emptyProgress,
  loadProgress,
  saveProgress,
} from '../utils/storage';
import type { ProgressState } from '../utils/storage';

interface Topic {
  id: string;
  name: string;
  module: number;
  group: string;
}

export function useProgress() {
  // Load existing progress once when the hook is first used.
  const [progress, setProgress] = useState<ProgressState>(loadProgress);

  // Persist every progress update so a page refresh does not lose completed work.
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  /**
   * Creates a flat topic list from the nested roadmap data.
   *
   * The IDs are based on module, group and topic indexes. Keep this format stable:
   * saved completion values use these IDs as their keys.
   */
  const topics = useMemo<Topic[]>(() => {
    const allTopics: Topic[] = [];

    modules.forEach((module, moduleIndex) => {
      const topicGroups = Object.entries(module.groups);

      topicGroups.forEach(([groupName, topicNames], groupIndex) => {
        topicNames.forEach((topicName, topicIndex) => {
          allTopics.push({
            id: `${moduleIndex}:${groupIndex}:${topicIndex}`,
            name: topicName,
            module: moduleIndex,
            group: groupName,
          });
        });
      });
    });

    return allTopics;
  }, []);

  const completedTopics = topics.filter((topic) => {
    return Boolean(progress.topics[topic.id]);
  }).length;

  const totalTopics = topics.length;

  const totalPercent = totalTopics === 0
    ? 0
    : Math.round((completedTopics / totalTopics) * 100);

  /**
   * Calculates the completion percentage for one roadmap module.
   */
  const modulePercent = useCallback((moduleIndex: number) => {
    const moduleTopics = topics.filter((topic) => {
      return topic.module === moduleIndex;
    });

    const completedInModule = moduleTopics.filter((topic) => {
      return Boolean(progress.topics[topic.id]);
    }).length;

    if (moduleTopics.length === 0) {
      return 0;
    }

    return Math.round((completedInModule / moduleTopics.length) * 100);
  }, [progress.topics, topics]);

  const projectFeatureCount = projects.reduce((total, _project, projectIndex) => {
    const completedFeatures = progress.features[projectIndex] ?? [];
    const completedCount = completedFeatures.filter(Boolean).length;

    return total + completedCount;
  }, 0);

  const totalFeatures = projects.reduce((total, project) => {
    return total + project.features.length;
  }, 0);

  const dsaCompleted = dsa.filter((_, topicIndex) => {
    return Boolean(progress.dsa[topicIndex]);
  }).length;

  /**
   * Marks a roadmap topic complete or incomplete.
   * Completion dates are used by the weekly activity chart.
   */
  function toggleTopic(topicId: string, isComplete: boolean) {
    setProgress((currentProgress) => {
      const completionDates = { ...currentProgress.completionDates };

      if (isComplete) {
        completionDates[topicId] = new Date().toISOString();
      } else {
        delete completionDates[topicId];
      }

      return {
        ...currentProgress,
        topics: {
          ...currentProgress.topics,
          [topicId]: isComplete,
        },
        completionDates,
      };
    });
  }

  /**
   * Updates one feature inside a project's checklist.
   */
  function toggleFeature(
    projectIndex: number,
    featureIndex: number,
    isComplete: boolean,
  ) {
    setProgress((currentProgress) => {
      const projectFeatures = [
        ...(currentProgress.features[projectIndex] ?? []),
      ];

      projectFeatures[featureIndex] = isComplete;

      return {
        ...currentProgress,
        features: {
          ...currentProgress.features,
          [projectIndex]: projectFeatures,
        },
      };
    });
  }

  /**
   * Updates one item in the separate DSA checklist.
   */
  function toggleDsa(topicIndex: number, isComplete: boolean) {
    setProgress((currentProgress) => ({
      ...currentProgress,
      dsa: {
        ...currentProgress.dsa,
        [topicIndex]: isComplete,
      },
    }));
  }

  /**
   * Replaces the current progress with values from an imported backup.
   * Missing fields are filled with empty objects for compatibility.
   */
  function importProgress(incomingProgress: Partial<ProgressState>) {
    setProgress({
      topics: incomingProgress.topics ?? {},
      features: incomingProgress.features ?? {},
      dsa: incomingProgress.dsa ?? {},
      notes: incomingProgress.notes ?? {},
      completionDates: incomingProgress.completionDates ?? {},
    });
  }

  /**
   * Clears all progress and returns the tracker to its initial state.
   */
  function resetProgress() {
    setProgress(emptyProgress);
  }

  return {
    progress,
    topics,
    completedTopics,
    totalTopics,
    totalPercent,
    modulePercent,
    projectFeatureCount,
    totalFeatures,
    dsaCompleted,
    toggleTopic,
    toggleFeature,
    toggleDsa,
    importProgress,
    resetProgress,
  };
}
