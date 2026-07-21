// lib/copy.ts
// All user-facing strings live here.
// Never write string literals in JSX — import from this file instead.
//
// Usage:
//   import { copy } from "@/lib/copy"
//   <EmptyState message={copy.projects.empty} />

export const copy = {
  // Global
  global: {
    loading:  "Loading",
    error:    "Something went wrong",
    retry:    "Try again",
    notFound: "Not found",
    empty:    "Nothing here yet",
    save:     "Save",
    cancel:   "Cancel",
    delete:   "Delete",
    edit:     "Edit",
    confirm:  "Confirm",
    back:     "Back",
  },

  // Auth
  auth: {
    login:           "Sign in",
    logout:          "Sign out",
    register:        "Create account",
    forgotPassword:  "Forgot password",
    resetPassword:   "Reset password",
    errors: {
      invalidCredentials: "Invalid email or password",
      emailTaken:         "This email is already registered",
      weakPassword:       "Password must be at least 8 characters",
      rateLimited:        "Too many attempts — try again in a minute",
    },
  },

  // Navigation
  nav: {
    home:      "Home",
    dashboard: "Dashboard",
    settings:  "Settings",
    profile:   "Profile",
  },

  // [Feature] — duplicate this block per feature
  // projects: {
  //   title:   "Projects",
  //   empty:   "No projects yet",
  //   error:   "Could not load projects",
  //   loading: "Loading projects",
  //   create:  "New project",
  //   delete:  "Delete project",
  // },

} as const;

export type Copy = typeof copy;
