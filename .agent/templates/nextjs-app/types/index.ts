// types/index.ts
// Global shared types used across the project.
// Feature-specific types go in types/[feature].ts

// ── Pagination ────────────────────────────────────────────
export interface PaginationParams {
  page:   number;
  limit:  number;
}

export interface PaginatedResult<T> {
  items:  T[];
  total:  number;
  page:   number;
  pages:  number;
  limit:  number;
}

// ── API responses ─────────────────────────────────────────
export type ApiResult<T> =
  | { ok: true;  data: T }
  | { ok: false; error: string; code?: string };

// ── Sort / Filter ─────────────────────────────────────────
export type SortOrder = "asc" | "desc";

export interface SortParams {
  field: string;
  order: SortOrder;
}

// ── UI state ──────────────────────────────────────────────
export type LoadingState = "idle" | "loading" | "success" | "error";

// ── Section / Grid (matches DESIGN.md components) ─────────
export interface SectionData {
  id:      string;
  eyebrow: string;   // short tracked label, e.g. "THE COLLECTION"
  title:   string;
  count?:  number;
}

export interface GridRowData {
  id:    string;
  label: string;
  value?: string;
  meta?:  string;
  href?:  string;
}

// ── User ──────────────────────────────────────────────────
export interface User {
  id:        string;
  email:     string;
  name?:     string;
  role:      "user" | "admin";
  createdAt: string;
}

export interface Session {
  user:      User;
  expiresAt: string;
}
