import {
  findDashboardBooks,
  findDashboardGroups,
  findDashboardSummary,
} from "./dashboard.repository.js";

export async function getDashboard() {
  const [groups, books, summary] = await Promise.all([
    findDashboardGroups(),
    findDashboardBooks(),
    findDashboardSummary(),
  ]);

  return {
    summary: summary[0] ?? {},
    groups: groups.map((group) => ({
      ...group,
      progress: group.task_count > 0
        ? Math.round((group.done_task_count / group.task_count) * 100)
        : 0,
    })),
    books,
  };
}
