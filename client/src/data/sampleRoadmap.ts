/**
 * Sample Roadmap
 *
 * Provides a small example of the new roadmap structure for development
 * and future UI work. It is a fixture, not the source of the existing dashboard data.
 */

import type { Roadmap } from '../types/roadmap';

export const sampleRoadmap: Roadmap = {
  id: '6e6f9d20-9d6b-4a4b-9d1d-1d3b2e8a1001',
  userId: '6e6f9d20-9d6b-4a4b-9d1d-1d3b2e8a1000',
  title: 'Learn Full Stack Development',
  description: 'A structured path from web fundamentals to building and deploying full-stack applications.',
  category: 'Software Development',
  status: 'active',
  startDate: null,
  targetDate: null,
  createdAt: '2026-12-03T00:00:00.000Z',
  updatedAt: '2026-12-03T00:00:00.000Z',
  phases: [
    {
      id: '6e6f9d20-9d6b-4a4b-9d1d-1d3b2e8a1100',
      title: 'Web Foundations',
      description: 'Learn the core technologies that power the web.',
      position: 0,
      modules: [
        {
          id: '6e6f9d20-9d6b-4a4b-9d1d-1d3b2e8a1200',
          title: 'HTML and CSS',
          description: 'Understand page structure, styling, and responsive layouts.',
          position: 0,
          completionCriteria: 'Build a responsive multi-page website.',
          tasks: [
            {
              id: '6e6f9d20-9d6b-4a4b-9d1d-1d3b2e8a1300',
              title: 'Learn semantic HTML',
              description: 'Study document structure, semantic elements, forms, and accessibility basics.',
              status: 'in_progress',
              priority: 'medium',
              position: 0,
              dueDate: null,
              completedAt: null,
              subtasks: [
                {
                  id: '6e6f9d20-9d6b-4a4b-9d1d-1d3b2e8a1400',
                  title: 'Understand the HTML document structure',
                  position: 0,
                  status: 'completed',
                  completedAt: '2026-12-02T10:00:00.000Z',
                },
                {
                  id: '6e6f9d20-9d6b-4a4b-9d1d-1d3b2e8a1401',
                  title: 'Use semantic elements appropriately',
                  position: 1,
                  status: 'in_progress',
                  completedAt: null,
                },
              ],
            },
            {
              id: '6e6f9d20-9d6b-4a4b-9d1d-1d3b2e8a1301',
              title: 'Build a responsive layout',
              description: 'Practice Flexbox, Grid, and media queries.',
              status: 'not_started',
              priority: 'high',
              position: 1,
              dueDate: null,
              completedAt: null,
              subtasks: [],
            },
          ],
        },
      ],
    },
  ],
};
