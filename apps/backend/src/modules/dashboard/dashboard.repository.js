import { query } from "../../lib/db.js";

export function findDashboardGroups() {
  return query(`
    SELECT
      g.id, g.name, g.theme, g.member_count, g.lesson_count, g.status,
      COALESCE(d.status, 'not_deployed') AS deploy_status,
      COALESCE(d.url, '') AS deploy_url,
      (SELECT COUNT(*) FROM group_tasks gt WHERE gt.group_id = g.id)::int AS task_count,
      (SELECT COUNT(*) FROM group_tasks gt WHERE gt.group_id = g.id AND gt.status = 'done')::int AS done_task_count
    FROM project_groups g
    LEFT JOIN deployment_status d ON d.group_id = g.id
    ORDER BY g.sort_order ASC
  `);
}

export function findDashboardBooks() {
  return query(`SELECT id, name, total_lessons FROM lesson_books ORDER BY sort_order ASC`);
}

export function findDashboardSummary() {
  return query(`
    SELECT
      (SELECT COUNT(*) FROM lessons)::int AS total_lessons,
      (SELECT COUNT(*) FROM lessons l WHERE
        EXISTS (SELECT 1 FROM vocabulary v WHERE v.lesson_id = l.id) OR
        EXISTS (SELECT 1 FROM grammar_points gp WHERE gp.lesson_id = l.id) OR
        EXISTS (SELECT 1 FROM dialogues d WHERE d.lesson_id = l.id) OR
        EXISTS (SELECT 1 FROM quiz_questions qq WHERE qq.lesson_id = l.id)
      )::int AS lessons_with_content,
      (SELECT COUNT(*) FROM project_groups)::int AS total_groups,
      (SELECT COUNT(*) FROM group_tasks)::int AS total_tasks,
      (SELECT COUNT(*) FROM group_tasks WHERE status = 'done')::int AS done_tasks,
      (SELECT COUNT(*) FROM deployment_status WHERE status = 'running')::int AS running_deployments
  `);
}
