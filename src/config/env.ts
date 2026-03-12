import { z } from "zod";

const envSchema = z.object({
  DISCORD_TOKEN: z.string().min(1),
  MINIMAX_API_KEY: z.string().min(1),
  MINIMAX_BASE_URL: z.string().url(),
  MINIMAX_MODEL: z.string().min(1),
  MODEL_PROVIDER: z.enum(["minimax"]).default("minimax"),
  REQUEST_TIMEOUT_MS: z.coerce.number().int().positive().default(25000),
  RETRY_ATTEMPTS: z.coerce.number().int().positive().default(3),
  RETRY_BASE_DELAY_MS: z.coerce.number().int().positive().default(500),
  RATE_LIMIT_GLOBAL_PER_MIN: z.coerce.number().int().positive().default(20),
  RATE_LIMIT_CHANNEL_PER_30S: z.coerce.number().int().positive().default(5)
});

export const env = envSchema.parse(process.env);
export type Env = z.infer<typeof envSchema>;
