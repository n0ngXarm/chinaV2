"use client";
// src/trpc/react.tsx — tRPC client for React components
// Wrap the app with <TRPCReactProvider> in src/app/layout.tsx
import { createTRPCReact } from "@trpc/react-query";
import { type AppRouter } from "@/server/api/routers/_app";

export const api = createTRPCReact<AppRouter>();
export { type AppRouter };
