import { z } from "zod";

export const createProjectSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title cannot exceed 100 characters"),

  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(2000, "Description cannot exceed 2000 characters"),

  deploymentUrl: z
    .string()
    .url("Please enter a valid deployment URL")
    .optional()
    .or(z.literal("")),
  visibility: z.boolean().default(false),
  status: z
    .enum(["in_progress", "review", "revision_required", "completed"])
    .default("PLANNING"),
});
