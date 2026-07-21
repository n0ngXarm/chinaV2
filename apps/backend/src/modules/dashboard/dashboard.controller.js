import { getDashboard } from "./dashboard.service.js";

export async function getDashboardOverview(_req, res, next) {
  try {
    res.json(await getDashboard());
  } catch (error) {
    next(error);
  }
}
