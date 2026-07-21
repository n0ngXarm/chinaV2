// lib/config.ts
// Single source for all site-wide constants.
// Never hardcode these values in components or services.

export const config = {
  // Site identity
  site: {
    name:        "[project name]",
    description: "[project description]",
    url:         process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
    locale:      "en",
  },

  // Pagination defaults
  pagination: {
    defaultLimit: 20,
    maxLimit:     100,
  },

  // Rate limits (requests per window)
  rateLimit: {
    auth:    { requests: 10, windowMs: 60_000 },
    api:     { requests: 100, windowMs: 60_000 },
  },

  // Feature flags
  features: {
    auth:        true,
    billing:     false,
    maintenance: false,
  },

  // External service URLs
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL ?? "",
  },
} as const;

export type Config = typeof config;
