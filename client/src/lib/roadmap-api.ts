/**
 * Provides typed browser requests for the authenticated roadmap API.
 * Keeping HTTP details here lets React components work with roadmap data without knowing endpoint URLs.
 */

import type { Roadmap } from '../types/roadmap';

const ROADMAP_API_URL = '/api/roadmaps';

interface ApiResponse<T> {
  status: 'ok';
  data: T;
}

interface ApiErrorResponse {
  error?: {
    message?: string;
    code?: string;
  };
}

async function request<T>(
  url: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(url, {
    ...options,
    credentials: 'include',
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    let message = 'The request could not be completed.';

    try {
      const errorResponse = await response.json() as ApiErrorResponse;
      message = errorResponse.error?.message ?? message;
    } catch {
      // Keep the fallback message when the server does not return JSON.
    }

    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

/**
 * Loads all roadmaps owned by the currently signed-in user.
 */
export async function fetchRoadmaps(): Promise<Roadmap[]> {
  const response = await request<ApiResponse<Roadmap[]>>(ROADMAP_API_URL);
  return response.data;
}

/**
 * Loads one roadmap after the API verifies that the current user owns it.
 */
export async function fetchRoadmap(roadmapId: string): Promise<Roadmap> {
  const response = await request<ApiResponse<Roadmap>>(
    `${ROADMAP_API_URL}/${encodeURIComponent(roadmapId)}`,
  );

  return response.data;
}

/**
 * Creates a roadmap and its complete nested structure in one transaction.
 */
export async function createRoadmapInCloud(roadmap: Roadmap): Promise<Roadmap> {
  const response = await request<ApiResponse<Roadmap>>(ROADMAP_API_URL, {
    method: 'POST',
    body: JSON.stringify(roadmap),
  });

  return response.data;
}

/**
 * Replaces a roadmap and its nested structure atomically.
 */
export async function saveRoadmapToCloud(roadmap: Roadmap): Promise<Roadmap> {
  const response = await request<ApiResponse<Roadmap>>(
    `${ROADMAP_API_URL}/${encodeURIComponent(roadmap.id)}`,
    {
      method: 'PUT',
      body: JSON.stringify(roadmap),
    },
  );

  return response.data;
}

/**
 * Updates roadmap-level details without replacing its phases, modules, or tasks.
 */
export async function updateRoadmapInCloud(
  roadmapId: string,
  changes: Partial<Pick<Roadmap, 'title' | 'description' | 'category' | 'status' | 'startDate' | 'targetDate'>>,
): Promise<Roadmap> {
  const response = await request<ApiResponse<Roadmap>>(
    `${ROADMAP_API_URL}/${encodeURIComponent(roadmapId)}`,
    {
      method: 'PATCH',
      body: JSON.stringify(changes),
    },
  );

  return response.data;
}

/**
 * Deletes one roadmap owned by the currently signed-in user.
 */
export async function deleteRoadmapFromCloud(roadmapId: string): Promise<void> {
  await request<void>(
    `${ROADMAP_API_URL}/${encodeURIComponent(roadmapId)}`,
    {
      method: 'DELETE',
    },
  );
}
