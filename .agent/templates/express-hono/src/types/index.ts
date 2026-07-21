// types/index.ts — shared types across the API
export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string; details?: unknown };

export interface PaginatedResult<T> {
  items: T[];
  meta: {
    page:       number;
    limit:      number;
    total:      number;
    totalPages: number;
  };
}

export interface AuthUser {
  id:    string;
  email: string;
  role:  "user" | "admin";
}

// Augment Express Request to include authenticated user
declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}
