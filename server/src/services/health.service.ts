/**
 * Contains the application logic used by health-check endpoints.
 * Keeping database checks in a service prevents controllers from owning database operations.
 */

import { pool } from "../db/client.js";

export async function checkDatabaseConnection(): Promise<boolean> {
  try {
    await pool.query("SELECT 1");
    return true;
  } catch {
    return false;
  }
}
