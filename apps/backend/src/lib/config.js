export const DEFAULT_CORS_ALLOWED_ORIGINS = Object.freeze([
  "https://nongmodels.com",
  "https://www.nongmodels.com",
  "https://central.nongmodels.com",
  "https://group1.nongmodels.com",
  "https://group2.nongmodels.com",
  "https://group3.nongmodels.com",
  "https://group4.nongmodels.com",
  "https://group5.nongmodels.com",
  "http://localhost:8101",
  "http://localhost:8102",
  "http://localhost:8103",
  "http://localhost:8104",
  "http://localhost:8105",
  "http://localhost:8106",
]);

const allowedOrigins = (process.env.CORS_ORIGIN || DEFAULT_CORS_ALLOWED_ORIGINS.join(","))
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

export const config = Object.freeze({
  port: Number(process.env.API_PORT || 5101),
  host: "0.0.0.0",
  nodeEnv: process.env.NODE_ENV,
  jsonLimit: "64kb",
  reports: Object.freeze({
    allowedKeys: Object.freeze(["category", "severity", "description", "steps"]),
    categories: Object.freeze(["bug", "content", "design", "suggestion"]),
    severities: Object.freeze(["low", "medium", "high"]),
    descriptionMinChars: 10,
    descriptionMaxChars: 4_000,
    stepsMaxChars: 3_000,
  }),
  cors: Object.freeze({
    allowedOrigins: Object.freeze(allowedOrigins),
    rejectedErrorCode: "CORS_ORIGIN_REJECTED",
    rejectedStatusCode: 403,
  }),
  database: Object.freeze({
    connectionString: process.env.DATABASE_URL,
    maxConnections: 10,
    idleTimeoutMillis: 30_000,
  }),
});
