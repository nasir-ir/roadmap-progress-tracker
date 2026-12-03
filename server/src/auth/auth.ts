/**
 * Configures Better Auth with the shared Drizzle database.
 * Email and password are enabled first; OAuth providers can be added when credentials are configured.
 */

import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";

import { db } from "../db/client.js";
import {
  accounts,
  sessions,
  users,
  verifications
} from "../db/schema.js";

const authSecret = process.env.BETTER_AUTH_SECRET;

if (!authSecret) {
  throw new Error("BETTER_AUTH_SECRET is missing. Add it to server/.env before starting the API.");
}

const authBaseUrl = process.env.BETTER_AUTH_URL || "http://localhost:3001";
const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";

export const auth = betterAuth({
  appName: "Roadmap Progress Tracker",
  baseURL: authBaseUrl,
  secret: authSecret,
  trustedOrigins: [clientUrl],
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      user: users,
      session: sessions,
      account: accounts,
      verification: verifications
    }
  }),
  emailAndPassword: {
    enabled: true
  },
  user: {
    modelName: "users",
    fields: {
      name: "displayName"
    }
  },
  session: {
    modelName: "sessions"
  },
  account: {
    modelName: "accounts"
  },
  verification: {
    modelName: "verifications"
  },
  advanced: {
    database: {
      generateId: "uuid"
    }
  }
});
