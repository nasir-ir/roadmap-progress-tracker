/**
 * Starts the API server.
 * The Express app is imported from app.ts so startup and route configuration stay separate.
 */

import app from "./app.js";

const port = Number(process.env.PORT) || 3001;

app.listen(port, () => {
  console.log(`API server is running on http://localhost:${port}`);
});
