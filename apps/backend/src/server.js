import http from "node:http";
import { URL } from "node:url";
import { pool, query } from "./db.js";

const port = Number(process.env.API_PORT || 5101);
const corsOrigin = process.env.CORS_ORIGIN || "*";

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": corsOrigin,
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  response.end(JSON.stringify(payload));
}

async function readBody(request) {
  const chunks = [];
  for await (const chunk of request) {
    chunks.push(chunk);
  }
  const body = Buffer.concat(chunks).toString("utf8");
  return body ? JSON.parse(body) : {};
}

function notFound(response) {
  sendJson(response, 404, { error: "Not found" });
}

async function getLessonList() {
  return query(
    `
      SELECT
        id,
        code,
        title,
        subtitle,
        theme,
        description,
        owner_note
      FROM lessons
      ORDER BY sort_order ASC
    `,
  );
}

async function getLessonDetail(lessonId) {
  const lessons = await query(
    `
      SELECT
        id,
        code,
        title,
        subtitle,
        theme,
        description,
        owner_note
      FROM lessons
      WHERE id = $1
      LIMIT 1
    `,
    [lessonId],
  );

  if (!lessons.length) return null;

  const [vocabulary, grammar, dialogues, quizRows] = await Promise.all([
    query(
      `
        SELECT id, hanzi, pinyin, thai, example
        FROM vocabulary
        WHERE lesson_id = $1
        ORDER BY sort_order ASC
      `,
      [lessonId],
    ),
    query(
      `
        SELECT id, pattern, explanation, example
        FROM grammar_points
        WHERE lesson_id = $1
        ORDER BY sort_order ASC
      `,
      [lessonId],
    ),
    query(
      `
        SELECT id, speaker, hanzi, pinyin, thai
        FROM dialogues
        WHERE lesson_id = $1
        ORDER BY sort_order ASC
      `,
      [lessonId],
    ),
    query(
      `
        SELECT
          q.id AS question_id,
          q.question,
          o.id AS option_id,
          o.label,
          o.is_correct
        FROM quiz_questions q
        JOIN quiz_options o ON o.question_id = q.id
        WHERE q.lesson_id = $1
        ORDER BY q.sort_order ASC, o.sort_order ASC
      `,
      [lessonId],
    ),
  ]);

  const quizMap = new Map();
  for (const row of quizRows) {
    if (!quizMap.has(row.question_id)) {
      quizMap.set(row.question_id, {
        id: row.question_id,
        question: row.question,
        options: [],
      });
    }

    quizMap.get(row.question_id).options.push({
      id: row.option_id,
      label: row.label,
      is_correct: row.is_correct,
    });
  }

  return {
    ...lessons[0],
    vocabulary,
    grammar,
    dialogues,
    quiz: [...quizMap.values()],
  };
}

async function handleQuizSubmit(request, response) {
  const body = await readBody(request);
  const lessonId = body.lessonId;
  const answers = Array.isArray(body.answers) ? body.answers : [];

  const rows = await query(
    `
      SELECT o.id AS option_id
      FROM quiz_options o
      JOIN quiz_questions q ON q.id = o.question_id
      WHERE q.lesson_id = $1
        AND o.is_correct = true
    `,
    [lessonId],
  );

  const correctOptions = new Set(rows.map((row) => Number(row.option_id)));
  const submittedOptions = new Set(answers.map((answer) => Number(answer.optionId)));
  const score = [...submittedOptions].filter((optionId) => correctOptions.has(optionId)).length;

  sendJson(response, 200, {
    lessonId,
    score,
    total: rows.length,
  });
}

async function route(request, response) {
  if (request.method === "OPTIONS") {
    sendJson(response, 204, {});
    return;
  }

  const url = new URL(request.url, `http://${request.headers.host}`);
  const pathParts = url.pathname.split("/").filter(Boolean);

  if (request.method === "GET" && url.pathname === "/health") {
    try {
      await pool.query("SELECT 1");
      sendJson(response, 200, { service: "china-v2-backend", database: "ok" });
    } catch (error) {
      sendJson(response, 503, { service: "china-v2-backend", database: "error", message: error.message });
    }
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/lessons") {
    sendJson(response, 200, await getLessonList());
    return;
  }

  if (request.method === "GET" && pathParts[0] === "api" && pathParts[1] === "lessons" && pathParts[2]) {
    const lessonId = pathParts[2];
    const section = pathParts[3];
    const lesson = await getLessonDetail(lessonId);
    if (!lesson) {
      notFound(response);
      return;
    }

    const sections = {
      vocabulary: lesson.vocabulary,
      grammar: lesson.grammar,
      dialogues: lesson.dialogues,
      quiz: lesson.quiz,
    };

    sendJson(response, 200, section ? sections[section] ?? lesson : lesson);
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/quiz/submit") {
    await handleQuizSubmit(request, response);
    return;
  }

  notFound(response);
}

const server = http.createServer((request, response) => {
  route(request, response).catch((error) => {
    sendJson(response, 500, { error: "Internal server error", message: error.message });
  });
});

server.listen(port, "0.0.0.0", () => {
  console.log(`China-v2 API listening on ${port}`);
});

