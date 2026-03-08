import { db } from "..";
import { feeds, users } from "../schema"; // استيراد users من schema
import { eq,asc  } from "drizzle-orm";
import { readConfig } from "../../../config"; // المسار الصحيح
import { sql } from "drizzle-orm/sql"; // optional for NULLS FIRST

export async function createFeed(name: string, url: string, userId: string) {
  const [result] = await db
    .insert(feeds)
    .values({ name, url, userId })
    .returning();
  return result;
}

// export async function getCurrentUser() {
//   const cfg = readConfig();
//   if (!cfg.currentUserName) throw new Error("No user currently logged in");
//   const [user] = await db.select().from(users).where(eq(users.name, cfg.currentUserName));
//   if (!user) throw new Error("Current user not found in database");
//   return user;
// }
export async function getCurrentUser() {
  const cfg = readConfig();
  if (!cfg.currentUserName) throw new Error("No user currently logged in");
  const [user] = await db.select().from(users).where(eq(users.name, cfg.currentUserName));
  if (!user) throw new Error("Current user not found in database");
  return user;
}

export async function getAllFeeds() {
    // Perform a left join to get feeds along with their associated user names
  const result = await db
    .select({
      feedId: feeds.id,
      feedName: feeds.name,
      feedUrl: feeds.url,
      createdAt: feeds.createdAt,
      userName: users.name,
    })
    .from(feeds)
    .leftJoin(users, eq(users.id, feeds.userId));

  return result; // Return all feeds with associated user names
}

export async function getFeedByUrl(url: string) {

  const result = await db
    .select()
    .from(feeds)
    .where(eq(feeds.url, url));

  return result[0];
}
/////////////////////////////////////////////////////////////////////////////

export async function markFeedFetched(feedId: string) {
  const now = new Date();
  await db
    .update(feeds)
    .set({ lastFetchedAt: now, updatedAt: now })
    .where(eq(feeds.id, feedId));
}

export async function getNextFeedToFetch() {
  const [nextFeed] = await db
    .select()
    .from(feeds)
    .orderBy(sql`"last_fetched_at" ASC NULLS FIRST`)
    .limit(1);

  return nextFeed;
}