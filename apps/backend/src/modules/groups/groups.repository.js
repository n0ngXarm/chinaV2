import { query } from "../../lib/db.js";

export function findGroups() {
  return query(`
    SELECT
      g.id,
      g.name,
      g.theme,
      g.member_count,
      g.lesson_count,
      g.status,
      g.sort_order
    FROM project_groups g
    ORDER BY g.sort_order ASC
  `);
}

export function findAllGroupMembers() {
  return query(`
    SELECT group_id, name, role, sort_order
    FROM group_members
    ORDER BY group_id ASC, sort_order ASC
  `);
}

export function findAllGroupLessons() {
  return query(`
    SELECT
      gl.group_id,
      l.id, l.book_id, l.lesson_number, l.title_zh, l.title_th, l.page_start,
      gl.sort_order AS group_sort
    FROM group_lessons gl
    JOIN lessons l ON l.id = gl.lesson_id
    ORDER BY gl.group_id ASC, gl.sort_order ASC
  `);
}

export function findGroup(groupId) {
  return query(
    `SELECT id, name, theme, member_count, lesson_count, status FROM project_groups WHERE id = $1`,
    [groupId],
  );
}

export function findGroupMembers(groupId) {
  return query(
    `SELECT id, name, role, responsibility, sort_order FROM group_members WHERE group_id = $1 ORDER BY sort_order ASC`,
    [groupId],
  );
}

export function findGroupLessons(groupId) {
  return query(
    `
      SELECT
        l.id, l.book_id, l.lesson_number, l.title_zh, l.title_th, l.page_start,
        gl.sort_order AS group_sort,
        (SELECT COUNT(*) FROM vocabulary v WHERE v.lesson_id = l.id)::int AS vocab_count,
        (SELECT COUNT(*) FROM grammar_points gp WHERE gp.lesson_id = l.id)::int AS grammar_count,
        (SELECT COUNT(*) FROM dialogues d WHERE d.lesson_id = l.id)::int AS dialogue_count,
        (SELECT COUNT(*) FROM quiz_questions qq WHERE qq.lesson_id = l.id)::int AS quiz_count
      FROM group_lessons gl
      JOIN lessons l ON l.id = gl.lesson_id
      WHERE gl.group_id = $1
      ORDER BY gl.sort_order ASC
    `,
    [groupId],
  );
}

export function findGroupTasks(groupId) {
  return query(
    `SELECT id, title, owner, status, due_label, sort_order FROM group_tasks WHERE group_id = $1 ORDER BY sort_order ASC`,
    [groupId],
  );
}

export function findGroupDeployment(groupId) {
  return query(
    `SELECT port, url, status, note, updated_at FROM deployment_status WHERE group_id = $1`,
    [groupId],
  );
}
