import { createTRPCRouter } from "../init";
import { pasteRouter } from "./paste";

export const appRouter = createTRPCRouter({
  paste: pasteRouter,
});

export type AppRouter = typeof appRouter;