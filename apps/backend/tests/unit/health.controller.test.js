import assert from "node:assert/strict";
import { test } from "node:test";

import { createGetHealth } from "../../src/modules/health/health.controller.js";

function createResponseRecorder() {
  return {
    statusCode: 200,
    body: null,
    status(statusCode) {
      this.statusCode = statusCode;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

test("health failure returns a stable public response without raw database details", async () => {
  const internalMessage = "connect ECONNREFUSED postgres.internal.example:5432";
  const logged = [];
  const getHealth = createGetHealth({
    healthStatus: async () => {
      throw new Error(internalMessage);
    },
    logger: {
      error(...args) {
        logged.push(args);
      },
    },
  });
  const response = createResponseRecorder();

  await getHealth({}, response);

  assert.equal(response.statusCode, 503);
  assert.deepEqual(response.body, {
    service: "china-v2-backend",
    database: "error",
    message: "Health check unavailable",
  });
  assert.equal(JSON.stringify(response.body).includes(internalMessage), false);
  assert.equal(logged.length, 1);
  assert.equal(logged[0][1].message, internalMessage);
});
