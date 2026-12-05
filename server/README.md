# Roadmap API

The roadmap API stores complete roadmap trees in PostgreSQL for the currently authenticated user.

## Base URL

`/api/roadmaps`

All endpoints require a valid Better Auth session cookie. The server derives the owner from that session; clients must not send a trusted `userId`.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/roadmaps` | List the signed-in user's roadmaps |
| POST | `/api/roadmaps` | Create a roadmap and its nested content |
| GET | `/api/roadmaps/:roadmapId` | Read one owned roadmap |
| PUT | `/api/roadmaps/:roadmapId` | Replace roadmap details and its complete nested tree |
| PATCH | `/api/roadmaps/:roadmapId` | Update roadmap-level details only |
| DELETE | `/api/roadmaps/:roadmapId` | Delete one owned roadmap |

## Roadmap hierarchy

A roadmap contains phases, phases contain modules, modules contain tasks, and tasks contain subtasks.

The POST and PUT endpoints accept the complete hierarchy. The server writes the hierarchy in a database transaction, so a failed write does not leave a partially saved roadmap. PUT replaces the nested tree while preserving the roadmap ID. PATCH changes only roadmap-level fields and does not touch nested content.

The API response uses the same camelCase roadmap shape as the React domain types.

## Ownership and errors

- Authentication middleware resolves the Better Auth session on every request.
- The authenticated user ID is taken from the session, never from the request body.
- Roadmap reads, updates, and deletes include both the roadmap ID and session user ID in their database filters.
- A roadmap that does not exist or belongs to another user returns the same `404 ROADMAP_NOT_FOUND` response.
- Invalid request bodies return the centralized `400 VALIDATION_ERROR` response.

## Existing browser data

The legacy progress tracker and its localStorage key are unchanged. The existing roadmap localStorage helper is also retained as a safe source for a later explicit import flow; the cloud API does not silently overwrite or delete browser data.
