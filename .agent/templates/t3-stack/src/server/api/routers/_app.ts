// src/server/api/routers/_app.ts
// Root router — merges all feature routers into one tRPC app router
import { createTRPCRouter } from "../trpc";
// import { projectRouter } from "./project"; // example

export const appRouter = createTRPCRouter({
  // project: projectRouter,  // register feature routers here
});

export type AppRouter = typeof appRouter;
