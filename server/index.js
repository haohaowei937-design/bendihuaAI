import { createApiServer } from "./app.js";
import { createDataStore } from "./dataStore.js";

const port = Number.parseInt(process.env.API_PORT ?? "8787", 10);
const host = process.env.API_HOST ?? "127.0.0.1";
const dataStore = createDataStore({ filePath: process.env.API_DATA_FILE });
const server = createApiServer({ dataStore });

server.listen(port, host, () => {
  console.log(`bendihuaAI API listening at http://${host}:${port}`);
});

function shutdown() {
  server.close(() => {
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
