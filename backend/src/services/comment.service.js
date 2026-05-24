import { eq, desc } from "drizzle-orm";
import { db } from "../db/index.js";
import { comments, users } from "../db/schema.js";
import { AppError } from "../utils/appError.js";

export const getCommentsByPostService = async (postId) => {
  return await db
    .select({
      id: comments.id,
      content: comments.content,
      postId: comments.postId,
      authorId: comments.authorId,
      authorName: users.name,
      createdAt: comments.createdAt,
      updatedAt: comments.updatedAt,
    })
    .from(comments)
    .innerJoin(users, eq(comments.authorId, users.id))
    .where(eq(comments.postId, postId))
    .orderBy(desc(comments.createdAt));
};

export const createCommentService = async (data, postId, authorId) => {
  const [comment] = await db
    .insert(comments)
    .values({ ...data, postId, authorId })
    .returning();

  const [withAuthor] = await db
    .select({
      id: comments.id,
      content: comments.content,
      postId: comments.postId,
      authorId: comments.authorId,
      authorName: users.name,
      createdAt: comments.createdAt,
      updatedAt: comments.updatedAt,
    })
    .from(comments)
    .innerJoin(users, eq(comments.authorId, users.id))
    .where(eq(comments.id, comment.id))
    .limit(1);

  return withAuthor;
};

export const deleteCommentService = async (commentId, userId, userRole) => {
  const [comment] = await db
    .select()
    .from(comments)
    .where(eq(comments.id, commentId))
    .limit(1);

  if (!comment)
    throw new AppError({ message: "Comment not found.", statusCode: 404 });

  if (comment.authorId !== userId && userRole !== "admin")
    throw new AppError({
      message: "Not authorized to delete this comment.",
      statusCode: 403,
    });

  await db.delete(comments).where(eq(comments.id, commentId));
};
