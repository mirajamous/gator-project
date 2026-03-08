import { users, feeds } from "../schema"; // استيراد table objects

export type User = typeof users.$inferSelect;
export type Feed = typeof feeds.$inferSelect;

export function printFeed(feed: Feed, user: User) {
  console.log("Feed Info:");
  console.log(`  Name: ${feed.name}`);
  console.log(`  URL: ${feed.url}`);
  console.log(`  Added by: ${user.name}`);
  console.log(`  Created At: ${feed.createdAt}`);
}