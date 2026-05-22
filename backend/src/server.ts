import { createApp } from "./app.js";
import { config } from "./config/index.js";
import { connectDatabase, disconnectDatabase } from "./config/database.js";
import { logger } from "./utils/logger.js";

const app = createApp();
let server: ReturnType<typeof app.listen>;

async function start() {
  await connectDatabase();
  server = app.listen(config.PORT, () => {
    logger.info(`MaxSteel API running on port ${config.PORT}`);
    logger.info(`Health: http://localhost:${config.PORT}/api/health`);
  });
}

function shutdown(signal: string) {
  logger.info(`${signal} received — shutting down gracefully`);
  if (!server) {
    process.exit(0);
    return;
  }
  server.close(async () => {
    await disconnectDatabase();
    logger.info("Server closed");
    process.exit(0);
  });
  setTimeout(() => {
    logger.error("Forced shutdown after timeout");
    process.exit(1);
  }, 10_000);
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

start().catch((err) => {
  logger.error("Failed to start server", { error: err });
  process.exit(1);
});

export default app;
