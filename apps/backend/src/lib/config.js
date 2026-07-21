const allowedOrigins = (process.env.CORS_ORIGIN || "*")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

export const config = Object.freeze({
  port: Number(process.env.API_PORT || 5101),
  host: "0.0.0.0",
  nodeEnv: process.env.NODE_ENV,
  jsonLimit: "64kb",
  cors: Object.freeze({
    allowedOrigins,
  }),
  database: Object.freeze({
    connectionString: process.env.DATABASE_URL,
    maxConnections: 10,
    idleTimeoutMillis: 30_000,
  }),
});
