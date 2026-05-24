import { config } from "dotenv";
import { z } from "zod";

config();

const envSchema = z.object({
  PORT: z
    .string()
    .default("5000")
    .transform((val) => Number(val)),

  NODE_ENV: z.enum(["development", "production", "test"]),

  BASE_URL: z.url(),

  CLIENT_URL: z.url(),

  ACCESS_TOKEN_SECRET: z
    .string()
    .min(32, "ACCESS_TOKEN_SECRET must be at least 32 characters"),

  ACCESS_TOKEN_EXPIRES: z.string(),

  DATABASE_URL: z.url(),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error(
    "Invalid environment variables:",
    parsedEnv.error.flatten().fieldErrors,
  );

  process.exit(1);
}

export const env = parsedEnv.data;
