import { eq, count } from "drizzle-orm";
import { db } from "../db/index.js";
import { boards, posts } from "../db/schema.js";
import { AppError } from "../utils/appError.js";
import { generateSlug } from "../utils/slug.utils.js";

export const createBoardService = async (data, ownerId) => {
  const { name, description } = data;
  const slug = generateSlug(name);

  const [slugExists] = await db
    .select()
    .from(boards)
    .where(eq(boards.slug, slug))
    .limit(1);

  if (slugExists)
    throw new AppError({
      message: "A board with this name already exists.",
      statusCode: 409,
    });

  const [board] = await db
    .insert(boards)
    .values({ name, slug, description, ownerId })
    .returning();

  return board;
};

export const getAllBoardsService = async () => {
  const result = await db
    .select({
      id: boards.id,
      name: boards.name,
      slug: boards.slug,
      description: boards.description,
      ownerId: boards.ownerId,
      createdAt: boards.createdAt,
      updatedAt: boards.updatedAt,
      postCount: count(posts.id),
    })
    .from(boards)
    .leftJoin(posts, eq(posts.boardId, boards.id))
    .groupBy(boards.id)
    .orderBy(boards.createdAt);

  return result;
};

export const getBoardByIdService = async (id) => {
  const [board] = await db
    .select()
    .from(boards)
    .where(eq(boards.id, id))
    .limit(1);

  if (!board)
    throw new AppError({ message: "Board not found.", statusCode: 404 });

  return board;
};

export const updateBoardService = async (id, data) => {
  const [board] = await db
    .select()
    .from(boards)
    .where(eq(boards.id, id))
    .limit(1);

  if (!board)
    throw new AppError({ message: "Board not found.", statusCode: 404 });

  const [updated] = await db
    .update(boards)
    .set({
      ...data,
      ...(data.name && { slug: generateSlug(data.name) }),
    })
    .where(eq(boards.id, id))
    .returning();

  return updated;
};

export const deleteBoardService = async (id) => {
  const [board] = await db
    .select()
    .from(boards)
    .where(eq(boards.id, id))
    .limit(1);

  if (!board)
    throw new AppError({ message: "Board not found.", statusCode: 404 });

  await db.delete(boards).where(eq(boards.id, id));
};
