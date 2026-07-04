import express from "express";
import cors from "cors";
import { pool, query } from "./db.js";

const app = express();
const port = Number(process.env.API_PORT || 5101);

app.use(cors({ origin: "*" }));
app.use(express.json());

function sendError(res, statusCode, message) {
  res.status(statusCode).json({ error: message });
}

async function getLessonDetail(lessonId) {
  const lessons = await query(
    `
      SELECT id, code, title, subtitle, theme, description, owner_note
      FROM lessons
      WHERE id = $1
      LIMIT 1
    `,
    [lessonId],
  );

  if (lessons.length === 0) return null;

  const [vocabulary, grammar, dialogues, quizRows] = await Promise.all([
    query(
      `
        SELECT id, hanzi, pinyin, thai, example, sort_order
        FROM vocabulary
        WHERE lesson_id = $1
        ORDER BY sort_order ASC, id ASC
      `,
      [lessonId],
    ),
    query(
      `
        SELECT id, pattern, explanation, example, sort_order
        FROM grammar_points
        WHERE lesson_id = $1
        ORDER BY sort_order ASC, id ASC
      `,
      [lessonId],
    ),
    query(
      `
        SELECT id, speaker, hanzi, pinyin, thai, sort_order
        FROM dialogues
        WHERE lesson_id = $1
        ORDER BY sort_order ASC, id ASC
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
        ORDER BY q.sort_order ASC, q.id ASC, o.sort_order ASC, o.id ASC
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
    quiz: Array.from(quizMap.values()),
  };
}

app.get("/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ service: "china-v2-backend", database: "ok" });
  } catch (error) {
    res.status(503).json({ service: "china-v2-backend", database: "error", message: error.message });
  }
});

app.get("/api/dashboard", async (req, res, next) => {
  try {
    const [lessonRows, memberRows, taskRows, summaryRows] = await Promise.all([
      query(`
        SELECT
          l.id,
          l.code,
          l.title,
          l.subtitle,
          l.theme,
          l.description,
          l.owner_note,
          COALESCE(g.id, '') AS group_id,
          COALESCE(g.name, 'ยังไม่มีกลุ่ม') AS group_name,
          COALESCE(g.concept, l.theme) AS concept,
          COALESCE(g.status, 'not_started') AS group_status,
          COALESCE(d.port, NULL) AS deploy_port,
          COALESCE(d.url, '') AS deploy_url,
          COALESCE(d.status, 'not_deployed') AS deploy_status,
          COALESCE(d.note, '') AS deploy_note,
          (SELECT COUNT(*) FROM vocabulary v WHERE v.lesson_id = l.id)::int AS vocabulary_count,
          (SELECT COUNT(*) FROM grammar_points gp WHERE gp.lesson_id = l.id)::int AS grammar_count,
          (SELECT COUNT(*) FROM dialogues dl WHERE dl.lesson_id = l.id)::int AS dialogue_count,
          (SELECT COUNT(*) FROM quiz_questions qq WHERE qq.lesson_id = l.id)::int AS quiz_count,
          (SELECT COUNT(*) FROM lesson_tasks lt WHERE lt.lesson_id = l.id)::int AS task_count,
          (SELECT COUNT(*) FROM lesson_tasks lt WHERE lt.lesson_id = l.id AND lt.status = 'done')::int AS done_task_count
        FROM lessons l
        LEFT JOIN project_groups g ON g.lesson_id = l.id
        LEFT JOIN deployment_status d ON d.lesson_id = l.id
        WHERE l.id <> 'lesson-template'
        ORDER BY l.sort_order ASC
      `),
      query(`
        SELECT id, group_id, name, role, responsibility, sort_order
        FROM group_members
        ORDER BY group_id ASC, sort_order ASC, id ASC
      `),
      query(`
        SELECT id, lesson_id, group_id, title, owner, status, due_label, sort_order
        FROM lesson_tasks
        ORDER BY lesson_id ASC, sort_order ASC, id ASC
      `),
      query(`
        SELECT
          (SELECT COUNT(*) FROM lessons WHERE id <> 'lesson-template')::int AS total_lessons,
          (SELECT COUNT(*) FROM project_groups)::int AS total_groups,
          (SELECT COUNT(*) FROM lesson_tasks)::int AS total_tasks,
          (SELECT COUNT(*) FROM lesson_tasks WHERE status = 'done')::int AS done_tasks,
          (SELECT COUNT(*) FROM deployment_status WHERE status = 'running')::int AS running_deployments
      `),
    ]);

    const membersByGroup = new Map();
    for (const member of memberRows) {
      if (!membersByGroup.has(member.group_id)) membersByGroup.set(member.group_id, []);
      membersByGroup.get(member.group_id).push(member);
    }

    const tasksByLesson = new Map();
    for (const task of taskRows) {
      if (!tasksByLesson.has(task.lesson_id)) tasksByLesson.set(task.lesson_id, []);
      tasksByLesson.get(task.lesson_id).push(task);
    }

    const lessons = lessonRows.map((lesson) => {
      const taskCount = lesson.task_count ?? 0;
      const doneTaskCount = lesson.done_task_count ?? 0;
      const contentCount =
        (lesson.vocabulary_count ?? 0) +
        (lesson.grammar_count ?? 0) +
        (lesson.dialogue_count ?? 0) +
        (lesson.quiz_count ?? 0);

      return {
        ...lesson,
        members: membersByGroup.get(lesson.group_id) ?? [],
        tasks: tasksByLesson.get(lesson.id) ?? [],
        progress: taskCount > 0 ? Math.round((doneTaskCount / taskCount) * 100) : contentCount > 0 ? 20 : 0,
      };
    });

    res.json({
      summary: summaryRows[0] ?? {
        total_lessons: 0,
        total_groups: 0,
        total_tasks: 0,
        done_tasks: 0,
        running_deployments: 0,
      },
      lessons,
    });
  } catch (error) {
    next(error);
  }
});

app.get("/api/lessons", async (req, res, next) => {
  try {
    const list = await query(`
      SELECT id, code, title, subtitle, theme, description, owner_note
      FROM lessons
      ORDER BY sort_order ASC
    `);
    res.json(list);
  } catch (error) {
    next(error);
  }
});

app.get("/api/groups", async (req, res, next) => {
  try {
    const groups = await query(`
      SELECT
        COALESCE(g.id, '') AS id,
        COALESCE(g.name, 'ยังไม่มีกลุ่ม') AS name,
        l.id AS lesson_id,
        l.title AS lesson_title,
        COALESCE(g.concept, l.theme) AS concept,
        COALESCE(g.status, 'not_started') AS status
      FROM lessons l
      LEFT JOIN project_groups g ON g.lesson_id = l.id
      WHERE l.id <> 'lesson-template'
      ORDER BY l.sort_order ASC
    `);
    res.json(groups);
  } catch (error) {
    next(error);
  }
});

app.get("/api/tasks", async (req, res, next) => {
  try {
    const list = await query(`
      SELECT
        lt.id,
        lt.lesson_id,
        l.title AS lesson_title,
        lt.group_id,
        COALESCE(g.name, '') AS group_name,
        lt.title,
        lt.owner,
        lt.status,
        lt.due_label,
        lt.sort_order
      FROM lesson_tasks lt
      JOIN lessons l ON l.id = lt.lesson_id
      LEFT JOIN project_groups g ON g.id = lt.group_id
      ORDER BY l.sort_order ASC, lt.sort_order ASC, lt.id ASC
    `);
    res.json(list);
  } catch (error) {
    next(error);
  }
});

app.get("/api/lessons/:lessonId", async (req, res, next) => {
  try {
    const lesson = await getLessonDetail(req.params.lessonId);
    if (!lesson) return sendError(res, 404, "Lesson not found");
    res.json(lesson);
  } catch (error) {
    next(error);
  }
});

app.get("/api/lessons/:lessonId/:section", async (req, res, next) => {
  try {
    const lesson = await getLessonDetail(req.params.lessonId);
    if (!lesson) return sendError(res, 404, "Lesson not found");

    const sections = {
      vocabulary: lesson.vocabulary,
      grammar: lesson.grammar,
      dialogues: lesson.dialogues,
      quiz: lesson.quiz,
    };

    if (!(req.params.section in sections)) return sendError(res, 400, "Invalid section requested");
    res.json(sections[req.params.section]);
  } catch (error) {
    next(error);
  }
});

app.post("/api/quiz/submit", async (req, res, next) => {
  try {
    const { lessonId, answers } = req.body;
    const submittedAnswers = Array.isArray(answers) ? answers : [];

    const rows = await query(
      `
        SELECT o.id AS option_id
        FROM quiz_options o
        JOIN quiz_questions q ON q.id = o.question_id
        WHERE q.lesson_id = $1 AND o.is_correct = true
      `,
      [lessonId],
    );

    const correctOptions = new Set(rows.map((row) => Number(row.option_id)));
    const submittedOptions = new Set(submittedAnswers.map((answer) => Number(answer.optionId)));
    const score = Array.from(submittedOptions).filter((optionId) => correctOptions.has(optionId)).length;

    res.json({ lessonId, score, total: rows.length });
  } catch (error) {
    next(error);
  }
});

app.use((req, res) => {
  sendError(res, 404, "Not found");
});

app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ error: "Internal server error", message: err.message });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`China-v2 read-only API listening on ${port}`);
});
