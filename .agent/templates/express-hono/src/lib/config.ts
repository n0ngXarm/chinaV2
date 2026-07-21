// lib/config.ts — ALL constants live here; never import process.env elsewhere
const env = process.env;

function requireEnv(key: string): string {
  const val = env[key];
  if (!val) throw new Error(`Missing required env var: ${key}`);
  return val;
}

export const config = {
  env:  (env.NODE_ENV ?? "development") as "development" | "test" | "production",
  port: Number(env.PORT ?? 3000),

  db: {
    url: requireEnv("DATABASE_URL"),
  },

  jwt: {
    secret:     requireEnv("JWT_SECRET"),
    expiresIn:  env.JWT_EXPIRES_IN ?? "7d",
  },

  rateLimit: {
    auth: { requests: 10,  windowMs: 60_000 },
    api:  { requests: 100, windowMs: 60_000 },
  },

  pagination: {
    defaultLimit: 20,
    maxLimit:     100,
  },
} as const;
