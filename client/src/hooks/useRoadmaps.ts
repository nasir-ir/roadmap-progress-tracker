/**
 * Manages the signed-in user's roadmap collection from the cloud API.
 * Components can use this hook to load and mutate server-owned roadmaps without touching localStorage.
 */

import { useCallback, useEffect, useState } from 'react';

import type { Roadmap } from '../types/roadmap';
import {
  createRoadmapInCloud,
  deleteRoadmapFromCloud,
  fetchRoadmaps,
  saveRoadmapToCloud,
  updateRoadmapInCloud,
} from '../lib/roadmap-api';

type RoadmapDetails = Partial<
  Pick<
    Roadmap,
    'title' | 'description' | 'category' | 'status' | 'startDate' | 'targetDate'
  >
>;

interface UseRoadmapsResult {
  roadmaps: Roadmap[];
  isLoading: boolean;
  error: string | null;
  refreshRoadmaps: () => Promise<void>;
  createRoadmap: (roadmap: Roadmap) => Promise<Roadmap>;
  saveRoadmap: (roadmap: Roadmap) => Promise<Roadmap>;
  updateRoadmap: (roadmapId: string, changes: RoadmapDetails) => Promise<Roadmap>;
  deleteRoadmap: (roadmapId: string) => Promise<void>;
}

export function useRoadmaps(): UseRoadmapsResult {
  const [roadmaps, setRoadmaps] = useState<Roadmap[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshRoadmaps = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const savedRoadmaps = await fetchRoadmaps();
      setRoadmaps(savedRoadmaps);
    } catch (requestError) {
      const message = requestError instanceof Error
        ? requestError.message
        : 'Could not load your roadmaps.';

      setError(message);
      throw requestError;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshRoadmaps().catch(() => {
      // The hook exposes the request error through its error state.
    });
  }, [refreshRoadmaps]);

  const createRoadmap = useCallback(async (roadmap: Roadmap) => {
    const createdRoadmap = await createRoadmapInCloud(roadmap);

    setRoadmaps((currentRoadmaps) => [
      ...currentRoadmaps,
      createdRoadmap,
    ]);

    return createdRoadmap;
  }, []);

  const saveRoadmap = useCallback(async (roadmap: Roadmap) => {
    const savedRoadmap = await saveRoadmapToCloud(roadmap);

    setRoadmaps((currentRoadmaps) => currentRoadmaps.map((currentRoadmap) => {
      return currentRoadmap.id === savedRoadmap.id
        ? savedRoadmap
        : currentRoadmap;
    }));

    return savedRoadmap;
  }, []);

  const updateRoadmap = useCallback(async (
    roadmapId: string,
    changes: RoadmapDetails,
  ) => {
    const updatedRoadmap = await updateRoadmapInCloud(roadmapId, changes);

    setRoadmaps((currentRoadmaps) => currentRoadmaps.map((currentRoadmap) => {
      return currentRoadmap.id === updatedRoadmap.id
        ? updatedRoadmap
        : currentRoadmap;
    }));

    return updatedRoadmap;
  }, []);

  const deleteRoadmap = useCallback(async (roadmapId: string) => {
    await deleteRoadmapFromCloud(roadmapId);

    setRoadmaps((currentRoadmaps) => {
      return currentRoadmaps.filter((roadmap) => roadmap.id !== roadmapId);
    });
  }, []);

  return {
    roadmaps,
    isLoading,
    error,
    refreshRoadmaps,
    createRoadmap,
    saveRoadmap,
    updateRoadmap,
    deleteRoadmap,
  };
}
