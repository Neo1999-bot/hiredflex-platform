import { buildApp } from "./app.js";
import { readConfig } from "./config.js";
import { connectDatabase } from "./db/client.js";
import { readIdentityConfig } from "./auth/identity.js";

async function main(): Promise<void> {
  const config = readConfig();
  const database = connectDatabase(config.databaseUrl);
  const app = buildApp({
    db: database.db,
    checkDatabase: database.ping,
    logger: config.nodeEnv !== "test",
    ...(readIdentityConfig() ? { identity: readIdentityConfig()! } : {}),
    ...(config.integrationApiKey
      ? { integrationApiKey: config.integrationApiKey }
      : {}),
  });

  app.addHook("onClose", async () => database.close());
  process.once("SIGINT", () => void app.close());
  process.once("SIGTERM", () => void app.close());

  await app.listen({ host: config.host, port: config.port });
}

main().catch((error: unknown) => {
  console.error("Failed to start HiredFlex API", error);
  process.exitCode = 1;
});
