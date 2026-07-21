// lib/config.ts — all site-wide constants in one place
// Vite exposes env vars with the VITE_ prefix via import.meta.env
export const config = {
  site: {
    name:        "[project name]",
    description: "[project description]",
    url:         import.meta.env.VITE_APP_URL ?? "http://localhost:5173",
    locale:      "en",
  },
  pagination: { defaultLimit: 20, maxLimit: 100 },
  rateLimit: {
    auth: { requests: 10, windowMs: 60_000 },
    api:  { requests: 100, windowMs: 60_000 },
  },
  features: {
    auth:        true,
    billing:     false,
    maintenance: false,
  },
  api: {
    baseUrl: import.meta.env.VITE_API_URL ?? "",
  },
} as const;

export type Config = typeof config;
