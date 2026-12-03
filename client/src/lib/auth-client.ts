/**
 * Creates the browser-side Better Auth client.
 * The Vite proxy forwards /api requests to Express during local development.
 */

import { createAuthClient } from 'better-auth/react';

export const authClient = createAuthClient({
  baseURL: window.location.origin,
});
