import { env } from "./config/env.js";
import { createDiscordClient } from "./bot/client.js";
import { registerHandlers } from "./bot/handlers.js";
import { MinimaxProvider } from "./providers/minimax.js";
import { RateLimiter } from "./utils/rateLimit.js";
import { logger } from "./utils/logger.js";

const main = async () => {
  const client = createDiscordClient();

  const provider = new MinimaxProvider({
    apiKey: env.MINIMAX_API_KEY,
    baseUrl: env.MINIMAX_BASE_URL,
    model: env.MINIMAX_MODEL,
    timeoutMs: env.REQUEST_TIMEOUT_MS,
    retryAttempts: env.RETRY_ATTEMPTS,
    retryBaseDelayMs: env.RETRY_BASE_DELAY_MS,
  });

  const globalLimiter = new RateLimiter({
    max: env.RATE_LIMIT_GLOBAL_PER_MIN,
    windowMs: 60_000,
  });

  const channelLimiter = new RateLimiter({
    max: env.RATE_LIMIT_CHANNEL_PER_30S,
    windowMs: 30_000,
  });

  registerHandlers(client, { provider, globalLimiter, channelLimiter });

  await client.login(env.DISCORD_TOKEN);
};

main().catch((error) => {
  logger.error({ error }, "Fatal startup error");
  process.exitCode = 1;
});
