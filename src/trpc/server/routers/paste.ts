import { z } from "zod";
import { eq, and, desc } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import { createTRPCRouter, baseProcedure, protectedProcedure } from "../init";
import { paste } from "@/db/schema";

export const pasteRouter = createTRPCRouter({
  // Create a new paste (protected - requires authentication)
  create: protectedProcedure
    .input(z.object({
      title: z.string().optional(),
      content: z.string().min(1, "Content cannot be empty"),
      language: z.string().default("text"),
      expiresAt: z.date().optional(),
      isPublic: z.boolean().default(true),
    }))
    .mutation(async ({ ctx, input }) => {
      const newPaste = await ctx.db.insert(paste).values({
        userId: ctx.user.id,
        title: input.title,
        content: input.content,
        language: input.language,
        expiresAt: input.expiresAt,
        isPublic: input.isPublic,
      }).returning();

      return newPaste[0];
    }),

  // Get a paste by ID (public - anyone can view if paste is public)
  getById: baseProcedure
    .input(z.object({
      id: z.string().uuid(),
      userId: z.string().optional(), // For user-specific access
    }))
    .query(async ({ ctx, input }) => {
      const foundPaste = await ctx.db.query.paste.findFirst({
        where: eq(paste.id, input.id),
        with: {
          user: {
            columns: {
              id: true,
              name: true,
            }
          }
        }
      });

      if (!foundPaste) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Paste not found",
        });
      }

      // Check if paste is expired
      if (foundPaste.expiresAt && foundPaste.expiresAt < new Date()) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Paste has expired",
        });
      }

      // Check if paste is public or if user owns it
      if (!foundPaste.isPublic && foundPaste.userId !== input.userId) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "This paste is private",
        });
      }

      return foundPaste;
    }),

  // Get user's pastes (protected)
  getUserPastes: protectedProcedure
    .input(z.object({
      limit: z.number().min(1).max(100).default(20),
      offset: z.number().min(0).default(0),
    }))
    .query(async ({ ctx, input }) => {
      const userPastes = await ctx.db.query.paste.findMany({
        where: eq(paste.userId, ctx.user.id),
        orderBy: desc(paste.createdAt),
        limit: input.limit,
        offset: input.offset,
      });

      return userPastes;
    }),

  // Update a paste (protected - user must own the paste)
  update: protectedProcedure
    .input(z.object({
      id: z.string().uuid(),
      title: z.string().optional(),
      content: z.string().min(1).optional(),
      language: z.string().optional(),
      expiresAt: z.date().optional(),
      isPublic: z.boolean().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // First check if paste exists and user owns it
      const existingPaste = await ctx.db.query.paste.findFirst({
        where: and(eq(paste.id, input.id), eq(paste.userId, ctx.user.id)),
      });

      if (!existingPaste) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Paste not found or you don't have permission to edit it",
        });
      }

      const { id, ...updateData } = input;
      const updatedPaste = await ctx.db
        .update(paste)
        .set({
          ...updateData,
          updatedAt: new Date(),
        })
        .where(eq(paste.id, id))
        .returning();

      return updatedPaste[0];
    }),

  // Delete a paste (protected - user must own the paste)
  delete: protectedProcedure
    .input(z.object({
      id: z.string().uuid(),
    }))
    .mutation(async ({ ctx, input }) => {
      // First check if paste exists and user owns it
      const existingPaste = await ctx.db.query.paste.findFirst({
        where: and(eq(paste.id, input.id), eq(paste.userId, ctx.user.id)),
      });

      if (!existingPaste) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Paste not found or you don't have permission to delete it",
        });
      }

      await ctx.db.delete(paste).where(eq(paste.id, input.id));

      return { success: true };
    }),

  // Get paste by user ID and paste ID for URL routing
  getByUserAndPasteId: baseProcedure
    .input(z.object({
      userId: z.string(),
      pasteId: z.string().uuid(),
    }))
    .query(async ({ ctx, input }) => {
      const foundPaste = await ctx.db.query.paste.findFirst({
        where: and(
          eq(paste.userId, input.userId),
          eq(paste.id, input.pasteId)
        ),
        with: {
          user: {
            columns: {
              id: true,
              name: true,
            }
          }
        }
      });

      if (!foundPaste) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Paste not found",
        });
      }

      // Check if paste is expired
      if (foundPaste.expiresAt && foundPaste.expiresAt < new Date()) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Paste has expired",
        });
      }

      // Only show public pastes or if user owns it
      if (!foundPaste.isPublic && foundPaste.userId !== input.userId) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "This paste is private",
        });
      }

      return foundPaste;
    }),
});