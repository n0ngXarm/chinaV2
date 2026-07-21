import assert from "node:assert/strict";
import { after, before, test } from "node:test";

import app from "../../src/app.js";
import { config } from "../../src/lib/config.js";
import { pool } from "../../src/lib/db.js";

/*
Test cases:
1. Report application and database health.
2. Return all seeded books.
3. Return seeded groups and members.
4. Return the seeded lesson catalogue and a safe lesson detail.
5. Keep every legacy progress route disabled with HTTP 410.
6. Return the JSON 404 envelope for an unknown API route.
7. Reject an incomplete quiz submission with the public validation contract.
8. Add CORS headers for an allowed origin.
9. Enforce the configured 64 KiB JSON body limit.
*/

let server;
let baseUrl;

before(async () => {
  server = await new Promise((resolve, reject) => {
    const listener = app.listen(0, "127.0.0.1", () => resolve(listener));
    listener.once("error", reject);
  });

  const address = server.address();
  assert.ok(address && typeof address !== "string");
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  if (server) {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
  await pool.end();
});

async function requestJson(path, options) {
  const response = await fetch(`${baseUrl}${path}`, options);
  assert.match(response.headers.get("content-type") ?? "", /^application\/json\b/);
  return { response, body: await response.json() };
}

test("GET /health reports application and database health", async () => {
  const { response, body } = await requestJson("/health");

  assert.equal(response.status, 200);
  assert.deepEqual(body, {
    service: "china-v2-backend",
    database: "ok",
  });
});

test("GET /api/books returns all seeded books", async () => {
  const { response, body } = await requestJson("/api/books");

  assert.equal(response.status, 200);
  assert.ok(Array.isArray(body));
  assert.equal(body.length, 3);
});

test("GET /api/groups returns seeded groups and members", async () => {
  const { response, body } = await requestJson("/api/groups");

  assert.equal(response.status, 200);
  assert.ok(Array.isArray(body));
  assert.equal(body.length, 5);
  assert.equal(
    body.reduce((total, group) => total + group.members.length, 0),
    17,
  );
});

test("lesson endpoints return the seeded catalogue without answer keys", async () => {
  const catalogue = await requestJson("/api/lessons");
  assert.equal(catalogue.response.status, 200);
  assert.ok(Array.isArray(catalogue.body));
  assert.equal(catalogue.body.length, 48);

  const detail = await requestJson("/api/lessons/hsk1-l10");
  assert.equal(detail.response.status, 200);
  assert.equal(detail.body.id, "hsk1-l10");
  assert.equal(detail.body.quiz.length, 3);

  for (const question of detail.body.quiz) {
    for (const option of question.options) {
      assert.equal(Object.hasOwn(option, "is_correct"), false);
    }
  }
});

test("legacy progress routes remain disabled", async () => {
  for (const [method, path] of [
    ["GET", "/api/progress"],
    ["PUT", "/api/progress/anonymous/lesson/hsk1-l10"],
  ]) {
    const { response, body } = await requestJson(path, { method });
    assert.equal(response.status, 410);
    assert.deepEqual(body, { error: "Learner progress tracking is disabled" });
  }
});

test("unknown API routes return the JSON 404 envelope", async () => {
  const { response, body } = await requestJson("/api/does-not-exist");

  assert.equal(response.status, 404);
  assert.deepEqual(body, { error: "Not found" });
});

test("POST /api/quiz/submit rejects an incomplete answer set", async () => {
  const { response, body } = await requestJson("/api/quiz/submit", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ lessonId: "hsk1-l10", answers: [] }),
  });

  assert.equal(response.status, 400);
  assert.deepEqual(body, {
    error: "Submit exactly one answer for every question",
  });
});

test("allowed browser origins receive a CORS response header", async () => {
  const origin = config.cors.allowedOrigins.includes("*")
    ? "https://frontend.example.test"
    : config.cors.allowedOrigins[0];
  assert.ok(origin);

  const { response } = await requestJson("/health", {
    headers: { origin },
  });

  assert.equal(response.status, 200);
  assert.equal(response.headers.get("access-control-allow-origin"), origin);
});

test("JSON payloads larger than 64 KiB are rejected", async () => {
  const { response, body } = await requestJson("/api/quiz/submit", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ padding: "x".repeat(66 * 1024) }),
  });

  assert.equal(response.status, 500);
  assert.equal(body.error, "Internal server error");
});
