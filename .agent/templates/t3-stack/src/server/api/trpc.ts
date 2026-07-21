// src/server/api/trpc.ts
// tRPC context factory and procedure builders
// This file is imported by all routers — keep it lean
import { initTRPC, TRPCError } from "@trpc/server";
import { type NextRequest } from "next/server";
import superjson from "superjson";
import { ZodError } from "zod";

/** Context created for each tRPC request */
export async function createTRPCContext(opts: { req: NextRequest }) {
  // Add auth session, DB client, etc. here
  return {
    // session: await getServerAuthSession(),
    // db,
    ...opts,
  };
}

type Context = Awaited<ReturnType<typeof createTRPCContext>>;

const t = initTRPC.context<Context>().create({
  transformer: superjson,
  errorFormatter({ shape, error }) {
    return {
      ...shape,
      data: {
        ...shape.data,
        zodError: error.cause instanceof ZodError ? error.cause.flatten() : null,
      },
    };
  },
});

export const createTRPCRouter   = t.router;
export const publicProcedure    = t.procedure;

// Protected procedure — add auth check middleware here
export const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  // if (!ctx.session?.user) throw new TRPCError({ code: "UNAUTHORIZED" });
  // return next({ ctx: { ...ctx, session: ctx.session } });
  return next({ ctx });
});
