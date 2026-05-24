import { z } from "zod";

export const voteSchema = z.object({
  postId: z.string().uuid("Invalid post ID."),
});
