import { createAnonymousReport } from "./reports.repository.js";

export async function submitAnonymousReport(report) {
  const rows = await createAnonymousReport(report);
  return { id: rows[0].id };
}
