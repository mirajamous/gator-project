import { db } from "..";
import { feedFollows, feeds, users } from "../schema";
import { eq,and} from "drizzle-orm";

export async function createFeedFollow(userId: string, feedId: string) {

  const [newFollow] = await db
    .insert(feedFollows)
    .values({
      userId,
      feedId,
    })
    .returning();

  const result = await db
    .select({
      id: feedFollows.id,
      createdAt: feedFollows.createdAt,
      userName: users.name,
      feedName: feeds.name,
    })
    .from(feedFollows)
    .innerJoin(users, eq(feedFollows.userId, users.id))
    .innerJoin(feeds, eq(feedFollows.feedId, feeds.id))
    .where(eq(feedFollows.id, newFollow.id));

  return result[0];
}

export async function getFeedFollowsForUser(userId: string) {

  const result = await db
    .select({
      feedId: feedFollows.feedId,
      feedName: feeds.name,
      userName: users.name,
    })
    .from(feedFollows)
    .innerJoin(users, eq(feedFollows.userId, users.id))
    .innerJoin(feeds, eq(feedFollows.feedId, feeds.id))
    .where(eq(feedFollows.userId, userId));

  return result;
}

// Function to get all followers of a specific feed
export async function deleteFeedFollow(userId: string, feedId: string) {
  const result = await db
    .delete(feedFollows)
    .where(and(
      eq(feedFollows.userId, userId),
      eq(feedFollows.feedId, feedId)
    ));

  return result; // Returns the number of rows deleted
}