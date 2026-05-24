import { z } from "zod";

export const createPostSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters.").max(100),
  description: z
    .string()
    .min(10, "Description must be at least 10 characters.")
    .max(1000),
  type: z.enum(["bug", "feature"]),
});

export const updatePostSchema = z.object({
  status: z.enum(["open", "in_progress", "shipped", "closed"]),
});

export type CreatePostInput = z.infer<typeof createPostSchema>;
export type UpdatePostInput = z.infer<typeof updatePostSchema>;
