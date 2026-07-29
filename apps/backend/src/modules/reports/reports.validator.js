import { config } from "../../lib/config.js";
import { COPY } from "../../lib/copy.js";

function isPlainObject(value) {
  return (
    value !== null
    && typeof value === "object"
    && !Array.isArray(value)
    && Object.getPrototypeOf(value) === Object.prototype
  );
}

function normalizeRequiredString(value, minChars, maxChars) {
  if (typeof value !== "string") return null;
  const normalized = value.trim();
  if (normalized.length < minChars || normalized.length > maxChars) return null;
  return normalized;
}

function normalizeOptionalString(value, maxChars) {
  if (value === undefined) return { valid: true, value: null };
  if (typeof value !== "string") return { valid: false, value: null };

  const normalized = value.trim();
  if (normalized.length > maxChars) return { valid: false, value: null };
  return { valid: true, value: normalized || null };
}

export function validateReportPayload(body) {
  if (!isPlainObject(body)) {
    return {
      error: { statusCode: 400, message: COPY.invalidReportPayload, fields: ["body"] },
    };
  }

  const unknownKeys = Object.keys(body).filter(
    (key) => !config.reports.allowedKeys.includes(key),
  );
  const invalidFields = [...unknownKeys];

  if (!config.reports.categories.includes(body.category)) {
    invalidFields.push("category");
  }
  if (!config.reports.severities.includes(body.severity)) {
    invalidFields.push("severity");
  }

  const description = normalizeRequiredString(
    body.description,
    config.reports.descriptionMinChars,
    config.reports.descriptionMaxChars,
  );
  if (description === null) {
    invalidFields.push("description");
  }

  const steps = normalizeOptionalString(body.steps, config.reports.stepsMaxChars);
  if (!steps.valid) {
    invalidFields.push("steps");
  }

  if (invalidFields.length > 0) {
    return {
      error: {
        statusCode: 400,
        message: COPY.invalidReportPayload,
        fields: [...new Set(invalidFields)],
      },
    };
  }

  return {
    data: {
      category: body.category,
      severity: body.severity,
      description,
      steps: steps.value,
    },
  };
}
