import { submitAnonymousReport } from "./reports.service.js";
import { validateReportPayload } from "./reports.validator.js";

export async function postReport(req, res, next) {
  try {
    const result = validateReportPayload(req.body);
    if (result.error) {
      return res.status(result.error.statusCode).json({
        error: result.error.message,
        fields: result.error.fields,
      });
    }

    const report = await submitAnonymousReport(result.data);
    return res.status(201).json({ success: true, id: report.id });
  } catch (error) {
    return next(error);
  }
}
