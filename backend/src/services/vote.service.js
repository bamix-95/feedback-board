import { and, eq, count } from "drizzle-orm";
import { db } from "../db/index.js";
import { votes } from "../db/schema.js";

export const toggleVoteService = async (postId, userId) => {
  const [existing] = await db
    .select()
    .from(votes)
    .where(and(eq(votes.postId, postId), eq(votes.userId, userId)))
    .limit(1);

  if (existing) {
    await db
      .delete(votes)
      .where(and(eq(votes.postId, postId), eq(votes.userId, userId)));

    return { voted: false, message: "Vote removed." };
  }

  await db.insert(votes).values({ postId, userId });

  return { voted: true, message: "Vote added." };
};

export const getVoteCountService = async (postId) => {
  const [result] = await db
    .select({ count: count() })
    .from(votes)
    .where(eq(votes.postId, postId));

  return result.count;
};

export const getUserVoteService = async (postId, userId) => {
  const [existing] = await db
    .select()
    .from(votes)
    .where(and(eq(votes.postId, postId), eq(votes.userId, userId)))
    .limit(1);

  return !!existing;
};
