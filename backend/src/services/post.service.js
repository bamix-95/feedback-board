import { eq, desc } from "drizzle-orm";
import { db } from "../db/index.js";
import { posts } from "../db/schema.js";
import { AppError } from "../utils/appError.js";

export const createPostService = async (data, boardId, authorId) => {
  const [post] = await db
    .insert(posts)
    .values({ ...data, boardId, authorId })
    .returning();

  return post;
};

export const getPostsByBoardService = async (boardId) => {
  return await db
    .select()
    .from(posts)
    .where(eq(posts.boardId, boardId))
    .orderBy(desc(posts.createdAt));
};

export const getPostByIdService = async (postId) => {
  const [post] = await db
    .select()
    .from(posts)
    .where(eq(posts.id, postId))
    .limit(1);

  if (!post)
    throw new AppError({ message: "Post not found.", statusCode: 404 });

  return post;
};

export const updatePostStatusService = async (postId, data) => {
  const [post] = await db
    .select()
    .from(posts)
    .where(eq(posts.id, postId))
    .limit(1);

  if (!post)
    throw new AppError({ message: "Post not found.", statusCode: 404 });

  const [updated] = await db
    .update(posts)
    .set(data)
    .where(eq(posts.id, postId))
    .returning();

  return updated;
};

export const deletePostService = async (postId) => {
  const [post] = await db
    .select()
    .from(posts)
    .where(eq(posts.id, postId))
    .limit(1);

  if (!post)
    throw new AppError({ message: "Post not found.", statusCode: 404 });

  await db.delete(posts).where(eq(posts.id, postId));
};

export const getPostsByUserService = async (userId) => {
  return await db
    .select()
    .from(posts)
    .where(eq(posts.authorId, userId))
    .orderBy(desc(posts.createdAt));
};
