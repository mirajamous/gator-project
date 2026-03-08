// import { desc, eq } from "drizzle-orm";
// import { db } from "../index";
// import { posts, feedFollows } from "../schema";


// export async function createPost(post: {
//   title: string;
//   url: string;
//   description?: string;
//   publishedAt?: Date;
//   feedId: string;
// }) {
//   await db.insert(posts).values({
//     title: post.title,
//     url: post.url,
//     description: post.description,
//     publishedAt: post.publishedAt,
//     feedId: post.feedId,
//   });
// }

// export async function getPostsForUser(userId: string, limit: number) {
//   const result = await db
//     .select()
//     .from(posts)
//     .innerJoin(feedFollows, eq(posts.feedId, feedFollows.feedId))
//     .where(eq(feedFollows.userId, userId))
//     .orderBy(desc(posts.publishedAt))
//     .limit(limit);

//   return result;
// }
// src/lib/db/queries/posts.ts
import { db } from "..";
import { posts, feedFollows } from "../schema";
import { eq, desc } from "drizzle-orm";

// Create a new post
export async function createPost(post: {
  title: string;
  url: string;
  description?: string;
  publishedAt?: Date;
  feedId: string;
}) {
  const [result] = await db.insert(posts).values(post).returning();
  return result;
}

// Get posts for a user, most recent first
export async function getPostsForUser(userId: string, limit: number) {
  const result = await db
    .select({
      postId: posts.id,
      title: posts.title,
      url: posts.url,
      description: posts.description,
      publishedAt: posts.publishedAt,
      feedId: posts.feedId,
    })
    .from(posts)
    .innerJoin(feedFollows, eq(posts.feedId, feedFollows.feedId))
    .where(eq(feedFollows.userId, userId))
    .orderBy(desc(posts.publishedAt))
    .limit(limit);

  return result;
}