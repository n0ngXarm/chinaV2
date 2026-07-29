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
8. Enforce the exact production and localhost CORS allowlist.
9. Reject disallowed origins with a generic 403 and no CORS disclosure.
10. Allow non-browser requests that omit Origin.
11. Enforce the configured 64 KiB JSON body limit.
12. Accept only anonymous report fields and normalize submitted text.
13. Reject invalid, personal, contact, metadata, URL, and oversized report payloads.
14. Keep report history unavailable.
15. Enforce the anonymous-only database schema and write constraints.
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

test("the exact production and localhost browser origins are allowed by CORS", async () => {
  const expectedOrigins = [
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
  ];

  assert.deepEqual(config.cors.allowedOrigins, expectedOrigins);
  assert.equal(config.cors.allowedOrigins.includes("*"), false);

  for (const origin of expectedOrigins) {
    const { response } = await requestJson("/health", {
      headers: { origin },
    });
    assert.equal(response.status, 200, origin);
    assert.equal(response.headers.get("access-control-allow-origin"), origin, origin);
  }
});

test("disallowed browser origins receive a generic 403 without CORS headers or stack details", async () => {
  const { response, body } = await requestJson("/health", {
    headers: { origin: "https://attacker.example" },
  });

  assert.equal(response.status, 403);
  assert.deepEqual(body, { error: "Forbidden" });
  assert.equal(response.headers.get("access-control-allow-origin"), null);
  assert.equal(Object.hasOwn(body, "stack"), false);
  assert.equal(JSON.stringify(body).includes("CORS_ORIGIN_REJECTED"), false);
  assert.equal(JSON.stringify(body).includes("Origin is not allowed"), false);
});

test("requests without an Origin header remain available for non-browser clients", async () => {
  const { response, body } = await requestJson("/health");

  assert.equal(response.status, 200);
  assert.deepEqual(body, {
    service: "china-v2-backend",
    database: "ok",
  });
  assert.equal(response.headers.get("access-control-allow-origin"), null);
});

test("JSON payloads larger than 64 KiB are rejected", async () => {
  const { response, body } = await requestJson("/api/quiz/submit", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ padding: "x".repeat(66 * 1024) }),
  });

  assert.equal(response.status, 413);
  assert.equal(body.error, "Payload too large");
});

test("POST /api/reports accepts only anonymous fields, trims text, and stores no personal data", async () => {
  const { response, body } = await requestJson("/api/reports", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      category: "bug",
      severity: "low",
      description: "  The quiz submit button does not respond.  ",
      steps: "  Open HSK 1, choose a quiz, then submit.  ",
    }),
  });

  assert.equal(response.status, 201);
  assert.equal(body.success, true);
  assert.equal(typeof body.id, "string");

  const result = await pool.query(
    "SELECT category, severity, description, steps FROM issue_reports WHERE id = $1",
    [body.id],
  );
  assert.deepEqual(result.rows[0], {
    category: "bug",
    severity: "low",
    description: "The quiz submit button does not respond.",
    steps: "Open HSK 1, choose a quiz, then submit.",
  });
});

test("issue_reports exposes only anonymous columns and rejects invalid direct writes", async () => {
  const columns = await pool.query(
    `
      SELECT column_name
      FROM information_schema.columns
      WHERE table_schema = 'public' AND table_name = 'issue_reports'
      ORDER BY ordinal_position
    `,
  );
  assert.deepEqual(
    columns.rows.map((row) => row.column_name),
    ["id", "category", "severity", "description", "steps", "created_at"],
  );

  const invalidRows = [
    ["other", "low", "A valid description for category enforcement.", null],
    ["bug", "urgent", "A valid description for severity enforcement.", null],
    ["bug", "low", "short", null],
    ["bug", "low", "A valid description with steps that are too long.", "x".repeat(3_001)],
  ];

  for (const values of invalidRows) {
    await assert.rejects(
      pool.query(
        "INSERT INTO issue_reports (category, severity, description, steps) VALUES ($1, $2, $3, $4)",
        values,
      ),
      (error) => error?.code === "23514",
    );
  }
});

test("POST /api/reports rejects invalid required values, boundaries, and types", async () => {
  const base = {
    category: "bug",
    severity: "low",
    description: "A valid anonymous report description.",
  };
  const cases = [
    ["missing category", { severity: "low", description: base.description }, ["category"]],
    ["invalid category", { ...base, category: "other" }, ["category"]],
    ["invalid severity", { ...base, severity: "urgent" }, ["severity"]],
    ["short description", { ...base, description: "too short" }, ["description"]],
    ["long description", { ...base, description: "x".repeat(4_001) }, ["description"]],
    ["non-string description", { ...base, description: 123 }, ["description"]],
    ["long steps", { ...base, steps: "x".repeat(3_001) }, ["steps"]],
    ["non-string steps", { ...base, steps: [] }, ["steps"]],
    ["array body", [base], ["body"]],
  ];

  for (const [label, payload, fields] of cases) {
    const { response, body } = await requestJson("/api/reports", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    assert.equal(response.status, 400, label);
    assert.equal(body.error, "Invalid report payload", label);
    assert.deepEqual(body.fields, fields, label);
  }
});

test("POST /api/reports rejects personal, contact, attachment, metadata, URL, and unknown fields", async () => {
  const base = {
    category: "content",
    severity: "medium",
    description: "The pinyin in this lesson needs correction.",
  };
  const forbiddenFields = [
    "name",
    "email",
    "phone",
    "contact",
    "attachment",
    "metadata",
    "url",
    "device",
  ];

  for (const field of forbiddenFields) {
    const { response, body } = await requestJson("/api/reports", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...base, [field]: "must not be stored" }),
    });
    assert.equal(response.status, 400, field);
    assert.equal(body.error, "Invalid report payload", field);
    assert.deepEqual(body.fields, [field], field);
  }
});

test("report endpoints do not expose history and reject malformed or oversized payloads", async () => {
  for (const path of ["/api/reports", "/api/reports/"]) {
    const get = await requestJson(path);
    assert.equal(get.response.status, 404, path);
    assert.deepEqual(get.body, { error: "Not found" }, path);
  }

  const malformed = await requestJson("/api/reports", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{",
  });
  assert.equal(malformed.response.status, 400);
  assert.deepEqual(malformed.body, { error: "Invalid JSON payload" });

  for (const path of ["/api/quiz/submit", "/api/reports", "/api/reports/"]) {
    const { response, body } = await requestJson(path, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ padding: "x".repeat(66 * 1024) }),
    });
    assert.equal(response.status, 413, path);
    assert.deepEqual(body, { error: "Payload too large" }, path);
  }
});
