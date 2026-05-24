import { z } from "zod";

export const createBoardSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters.").max(100),
  description: z
    .string()
    .min(10, "Description must be at least 10 characters.")
    .max(500),
});

export const updateBoardSchema = createBoardSchema.partial();

export type CreateBoardInput = z.infer<typeof createBoardSchema>;
export type UpdateBoardInput = z.infer<typeof updateBoardSchema>;
