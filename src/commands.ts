// import { createUser, getUserByName } from "./lib/db/queries/users";
// import { setUser, readConfig } from "./config";
// import { deleteAllUsers } from "./lib/db/queries/users";
// import { getUsers } from "./lib/db/queries/users";
// import { fetchFeed } from "./lib/rss/fetchFeed";
// import { createFeed, getCurrentUser } from "./lib/db/queries/feeds";
// import { printFeed } from "./lib/db/queries/utils";
// import { getAllFeeds } from "./lib/db/queries/feeds";
// import { createFeedFollow, getFeedFollowsForUser } from "./lib/db/queries/feedFollows";
// import { getFeedByUrl } from "./lib/db/queries/feeds";
// import { User,Feed } from "./lib/db/schema";

// export type CommandHandler = (
//   cmdName: string,
//   ...args: string[]
// ) => Promise<void>;

// export type CommandsRegistry = Record<string, CommandHandler>;

// export type UserCommandHandler = (
//   cmdName: string,
//   user: User,
//   ...args: string[]
// ) => Promise<void>;

// // Middleware type for commands that require a logged-in user
// export type MiddlewareLoggedIn = (handler: UserCommandHandler) => CommandHandler;

// // Middleware implementation
// export const middlewareLoggedIn: MiddlewareLoggedIn = (handler) => {
//   return async (cmdName, ...args) => {
//     try {
//       const user = await getCurrentUser(); // Get the currently logged-in user
//       if (!user) {
//         throw new Error("No user currently logged in");
//       }
//       await handler(cmdName, user, ...args); // Call the original handler with the user
//     } catch (err: any) {
//       console.error("Error:", err.message);
//       process.exit(1);
//     }
//   };
// };
// // ---------------- REGISTER COMMAND ----------------

// export const handlerRegister: CommandHandler = async (cmdName, ...args) => {

//   if (args.length === 0) {
//     throw new Error("Username is required");
//   }

//   const name = args[0];

//   const existingUser = await getUserByName(name);

//   if (existingUser) {
//     throw new Error("User already exists");
//   }

//   const user = await createUser(name);

//   const cfg = readConfig();
//   setUser(name, cfg);

//   console.log("User created successfully!");
//   console.log(user);
// };


// // ---------------- LOGIN COMMAND ----------------

// export const handlerLogin: CommandHandler = async (cmdName, ...args) => {

//   if (args.length === 0) {
//     throw new Error("Username is required");
//   }

//   const name = args[0];

//   const user = await getUserByName(name);

//   if (!user) {
//     throw new Error("User does not exist");
//   }

//   const cfg = readConfig();
//   setUser(name, cfg);

//   console.log(`Logged in as ${name}`);
// };


// // ---------------- REGISTER COMMAND FUNCTION ----------------

// export function registerCommand(
//   registry: CommandsRegistry,
//   cmdName: string,
//   handler: CommandHandler
// ) {
//   registry[cmdName] = handler;
// }


// // ---------------- RUN COMMAND FUNCTION ----------------

// export async function runCommand(
//   registry: CommandsRegistry,
//   cmdName: string,
//   ...args: string[]
// ) {

//   const handler = registry[cmdName];

//   if (!handler) {
//     throw new Error(`Unknown command: ${cmdName}`);
//   }

//   await handler(cmdName, ...args);
// }
// // ---------------- RESET COMMAND ----------------
// export const handlerReset: CommandHandler = async () => {
//   try {
//     await deleteAllUsers();
//     console.log("Database has been reset successfully!");
//     process.exit(0);
//   } catch (err: any) {
//     console.error("Failed to reset database:", err.message);
//     process.exit(1);
//   }
// };

// // ---------------- USERS COMMAND ----------------
// export const handlerUsers: CommandHandler = async () => {
//   try {
//     const usersList = await getUsers(); // get all users from the database
//     const cfg = readConfig(); // read the config to get the current user

//     usersList.forEach((user) => {
//       const currentMarker = cfg.currentUserName === user.name ? " (current)" : "";
//       console.log(`* ${user.name}${currentMarker}`);
//     });

//     process.exit(0); // exit successfully after listing users
//   } catch (err: any) {
//     console.error("Failed to list users:", err.message);
//     process.exit(1); // exit with error code if something goes wrong
//   }
// };

// // ---------------- AGG COMMAND ----------------
// export const handlerAgg: CommandHandler = async () => {
//   try {
//     const feed = await fetchFeed("https://www.wagslane.dev/index.xml");
//     console.log(JSON.stringify(feed, null, 2));
//     process.exit(0);
//   } catch (err: any) {
//     console.error("Failed to fetch RSS feed:", err.message);
//     process.exit(1);
//   }
// };

// // ---------------- ADDFEED COMMAND ----------------
// export const handlerAddFeed: CommandHandler = async (cmdName, ...args) => {
//   if (args.length !== 2) {
//     throw new Error("Usage: addfeed <name> <url>");
//   }

//   const [name, url] = args;

//   try {
//     const user = await getCurrentUser(); // get the currently logged in user
//     const feed = await createFeed(name, url, user.id);
//     const follow = await createFeedFollow(user.id, feed.id);
//     printFeed(feed, user);
//     console.log(`${follow.userName} is now following ${follow.feedName}`);

//     process.exit(0);
//   } catch (err: any) {
//     console.error("Failed to add feed:", err.message);
//     process.exit(1);
//   }
// };


// // ---------------- LIST FEEDS COMMAND ----------------
// export const handlerListFeeds: CommandHandler = async () => {
//   try {
//     const allFeeds = await getAllFeeds();

//     if (allFeeds.length === 0) {
//       console.log("No feeds found.");
//     } else {
//       allFeeds.forEach((f) => {
//         console.log("Feed Info:");
//         console.log(`  Name: ${f.feedName}`);
//         console.log(`  URL: ${f.feedUrl}`);
//         console.log(`  Added by: ${f.userName ?? "Unknown"}`);
//         console.log(`  Created At: ${f.createdAt}`);
//         console.log("-------------------------");
//       });
//     }

//     process.exit(0);
//   } catch (err: any) {
//     console.error("Failed to list feeds:", err.message);
//     process.exit(1);
//   }

// };

// // ---------------- FOLLOW FEED COMMAND ----------------
// export const handlerFollow: CommandHandler = async (_, url) => {

//   if (!url) {
//     throw new Error("Usage: follow <feed_url>");
//   }

//   const user = await getCurrentUser();
//   const feed = await getFeedByUrl(url);

//   if (!feed) {
//     throw new Error("Feed not found");
//   }
// try{
//  const follow = await createFeedFollow(user.id, feed.id);
//   console.log(`${follow.userName} is now following ${follow.feedName}`);

// }catch(err){
//    console.log("You are already following this feed.");
// }
//  };


// // ---------------- LIST FOLLOWING COMMAND ----------------
// export const handlerFollowing: CommandHandler = async () => {

//   const user = await getCurrentUser();

//   const follows = await getFeedFollowsForUser(user.id);

//   follows.forEach((f) => {
//     console.log(f.feedName);
//   });
// };

// src/commands.ts
import { createUser, getUserByName, deleteAllUsers, getUsers } from "./lib/db/queries/users";
import { setUser, readConfig } from "./config";
import { fetchFeed } from "./lib/rss/fetchFeed";
import {
  createFeed,
  getCurrentUser,
  getAllFeeds,
  getFeedByUrl,
  markFeedFetched,
  getNextFeedToFetch
} from "./lib/db/queries/feeds";
import { printFeed } from "./lib/db/queries/utils";
import { createFeedFollow, getFeedFollowsForUser } from "./lib/db/queries/feedFollows";
import type { User, Feed } from "./lib/db/schema";
import {deleteFeedFollow} from "./lib/db/queries/feedFollows";
import { createPost,getPostsForUser } from "./lib/db/queries/posts";
// ---------------- TYPES ----------------
export type CommandHandler = (cmdName: string, ...args: string[]) => Promise<void>;
export type CommandsRegistry = Record<string, CommandHandler>;

export type UserCommandHandler = (
  cmdName: string,
  user: User,
  ...args: string[]
) => Promise<void>;

// Middleware type for commands that require a logged-in user
export type MiddlewareLoggedIn = (handler: UserCommandHandler) => CommandHandler;

// ---------------- MIDDLEWARE ----------------
export const middlewareLoggedIn: MiddlewareLoggedIn = (handler) => {
  return async (cmdName, ...args) => {
    try {
      const user = await getCurrentUser(); // Get the currently logged-in user
      if (!user) throw new Error("No user currently logged in");
      await handler(cmdName, user, ...args); // Call the original handler with the user
    } catch (err: any) {
      console.error("Error:", err.message);
      process.exit(1);
    }
  };
};

// ---------------- REGISTER & RUN ----------------
export function registerCommand(registry: CommandsRegistry, cmdName: string, handler: CommandHandler) {
  registry[cmdName] = handler;
}

export async function runCommand(registry: CommandsRegistry, cmdName: string, ...args: string[]) {
  const handler = registry[cmdName];
  if (!handler) throw new Error(`Unknown command: ${cmdName}`);
  await handler(cmdName, ...args);
}

// ---------------- LOGIN & REGISTER ----------------
// export const handlerRegister: CommandHandler = async (cmdName, ...args) => {
//   if (args.length === 0) throw new Error("Username is required");
//   const name = args[0];
//   const existingUser = await getUserByName(name);
//   if (existingUser) throw new Error("User already exists");

//   const user = await createUser(name);
//   const cfg = readConfig();
//   setUser(name, cfg);

//   console.log("User created successfully!");
//   console.log(user);
// };

// export const handlerLogin: CommandHandler = async (cmdName, ...args) => {
//   if (args.length === 0) throw new Error("Username is required");
//   const name = args[0];
//   const user = await getUserByName(name);
//   if (!user) throw new Error("User does not exist");

//   const cfg = readConfig();
//   setUser(name, cfg);
//   console.log(`Logged in as ${name}`);
// };
export const handlerRegister: CommandHandler = async (cmdName, ...args) => {
  if (args.length === 0) throw new Error("Username is required");
  const name = args[0];
  const existingUser = await getUserByName(name);
  if (existingUser) throw new Error("User already exists");

  const user = await createUser(name);

  // ✅ Pass only the username
  setUser(name);

  console.log("User created successfully!");
  console.log(user);
};

export const handlerLogin: CommandHandler = async (cmdName, ...args) => {
  if (args.length === 0) throw new Error("Username is required");
  const name = args[0];
  const user = await getUserByName(name);
  if (!user) throw new Error("User does not exist");

  // ✅ Pass only the username
  setUser(name);

  console.log(`Logged in as ${name}`);
};
// ---------------- RESET ----------------
export const handlerReset: CommandHandler = async () => {
  try {
    await deleteAllUsers();
    console.log("Database has been reset successfully!");
    process.exit(0);
  } catch (err: any) {
    console.error("Failed to reset database:", err.message);
    process.exit(1);
  }
};

// ---------------- USERS ----------------
export const handlerUsers: CommandHandler = async () => {
  try {
    const usersList = await getUsers();
    const cfg = readConfig();
    usersList.forEach((user) => {
      const currentMarker = cfg.currentUserName === user.name ? " (current)" : "";
      console.log(`* ${user.name}${currentMarker}`);
    });
    process.exit(0);
  } catch (err: any) {
    console.error("Failed to list users:", err.message);
    process.exit(1);
  }
};

// ---------------- AGG ----------------
// export const handlerAgg: CommandHandler = async () => {
//   try {
//     const feed = await fetchFeed("https://www.wagslane.dev/index.xml");
//     console.log(JSON.stringify(feed, null, 2));
//     process.exit(0);
//   } catch (err: any) {
//     console.error("Failed to fetch RSS feed:", err.message);
//     process.exit(1);
//   }
// };

// ---------------- AGG (improved) ----------------
export const handlerAgg: CommandHandler = async (_, intervalStr) => {
  if (!intervalStr) {
    throw new Error("Usage: agg <interval>");
  }

  const parseDuration = (str: string) => {
    const match = str.match(/^(\d+)(ms|s|m|h)$/);
    if (!match) throw new Error("Invalid duration format");
    const [_, value, unit] = match;
    const num = parseInt(value);
    switch (unit) {
      case "ms": return num;
      case "s": return num * 1000;
      case "m": return num * 60 * 1000;
      case "h": return num * 60 * 60 * 1000;
    }
    return num;
  };

  const intervalMs = parseDuration(intervalStr);
  console.log(`Collecting feeds every ${intervalStr}`);

  const scrapeFeeds = async () => {
    const feed = await getNextFeedToFetch();
    if (!feed) return console.log("No feeds to fetch");

    await markFeedFetched(feed.id);
    const parsedFeed = await fetchFeed(feed.url);

  
//     for (const item of parsedFeed.channel.item) {
//   try {
//     await createPost({
//       title: item.title,
//       url: item.link,
//       description: item.description,
//       publishedAt: item.pubDate ? new Date(item.pubDate) : undefined,
//       feedId: feed.id,
//     });

//     console.log(`[${feed.name}] ${item.title}`);
//   } catch (err) {
//     // If there's an error (like a duplicate URL), we log it and continue with the next item
//   }
// }
for (const item of parsedFeed.channel.item) {
  try {
    await createPost({
      title: item.title,
      url: item.link,
      description: item.description,
      publishedAt: item.pubDate ? new Date(item.pubDate) : undefined,
      feedId: feed.id,
    });
    console.log(`[${feed.name}] ${item.title}`);
  } catch (err) {
    // Ignore duplicates or errors
  }
}

  };

  await scrapeFeeds(); // run immediately
  const intervalId = setInterval(() => scrapeFeeds().catch(console.error), intervalMs);

  await new Promise<void>((resolve) => {
    process.on("SIGINT", () => {
      console.log("Shutting down feed aggregator...");
      clearInterval(intervalId);
      resolve();
    });
  });
};

// ---------------- BROWSE POSTS ----------------
// export const handlerBrowse: CommandHandler = async (_, ...args) => {
//   const limit = args[0] ? Number(args[0]) : 2;

//   const config = readConfig();

//   if (!config.currentUserName) {
//     throw new Error("No current user set");
//   }

//   const user = await getUserByName(config.currentUserName);

//   if (!user) {
//     throw new Error("User not found");
//   }

//   const postsWithJoin = await getPostsForUser(user.id, limit);

//   for (const row of postsWithJoin) {
//     const post = row.posts; // <-- extract posts from the joined object
//     console.log(post.title);
//     console.log(post.url);
//     console.log("-----");
//   }
// };
export const handlerBrowse: CommandHandler = async (_, ...args) => {
  const limit = args[0] ? Number(args[0]) : 2;

  const cfg = readConfig();
  if (!cfg.currentUserName) throw new Error("No current user set");

  // Get the user object
  const user = await getUserByName(cfg.currentUserName);
  if (!user) throw new Error("User not found");

  // Get posts for the user
  const posts = await getPostsForUser(user.id, limit);

  if (posts.length === 0) {
    console.log("No posts found for your feeds.");
    return;
  }

  // Print posts
  for (const post of posts) {
    console.log(`Title: ${post.title}`);
    console.log(`URL:   ${post.url}`);
    console.log(`Published: ${post.publishedAt}`);
    console.log("----------------------------");
  }
};
// ---------------- ADDFEED ----------------
export const handlerAddFeed: UserCommandHandler = async (cmdName, user, ...args) => {
  if (args.length !== 2) throw new Error("Usage: addfeed <name> <url>");
  const [name, url] = args;

  const feed = await createFeed(name, url, user.id);
  const follow = await createFeedFollow(user.id, feed.id);

  printFeed(feed, user);
  console.log(`${follow.userName} is now following ${follow.feedName}`);
};

// ---------------- FOLLOW ----------------
export const handlerFollow: UserCommandHandler = async (cmdName, user, ...args) => {
  if (args.length === 0) throw new Error("Usage: follow <feed_url>");
  const url = args[0];

  const feed = await getFeedByUrl(url);
  if (!feed) throw new Error("Feed not found");

  try {
    const follow = await createFeedFollow(user.id, feed.id);
    console.log(`${follow.userName} is now following ${follow.feedName}`);
  } catch (err: any) {
    if (err.message.includes("unique_user_feed")) {
      console.log("You are already following this feed.");
    } else {
      throw err;
    }
  }
};

// ---------------- FOLLOWING ----------------
export const handlerFollowing: UserCommandHandler = async (cmdName, user) => {
  const follows = await getFeedFollowsForUser(user.id);
  follows.forEach((f) => console.log(f.feedName));
};

// ---------------- LIST FEEDS ----------------
export const handlerListFeeds: CommandHandler = async () => {
  const allFeeds = await getAllFeeds();
  if (allFeeds.length === 0) {
    console.log("No feeds found.");
    return;
  }
  for (const f of allFeeds) {
    console.log("Feed Info:");
    console.log(`  Name: ${f.feedName}`);
    console.log(`  URL: ${f.feedUrl}`);
    console.log(`  Added by: ${f.userName ?? "Unknown"}`);
    console.log(`  Created At: ${f.createdAt}`);
    console.log("-------------------------");
  }
};

// export const handlerUnfollow: UserCommandHandler = async (_, user, feedUrl) => {
//   if (!feedUrl) {
//     throw new Error("Usage: unfollow <feed_url>");
//   }

//  // Get the feed by URL
//   const feed = await getFeedByUrl(feedUrl);
//   if (!feed) {
//     throw new Error("Feed not found");
//   }


// };

export const handlerUnfollow: UserCommandHandler = async (_, user, feedUrl) => {
  if (!feedUrl) {
    throw new Error("Usage: unfollow <feed_url>");
  }

  const feed = await getFeedByUrl(feedUrl);
  if (!feed) {
    throw new Error("Feed not found");
  }

  // Check if the user is currently following the feed
  const follows = await getFeedFollowsForUser(user.id);
  const isFollowing = follows.some(f => f.feedId === feed.id);

  if (!isFollowing) {
    console.log(`You are not following ${feed.name}`);
    return;
  }

  // If the user is following the feed, proceed to unfollow
  await deleteFeedFollow(user.id, feed.id);
  console.log(`${user.name} has unfollowed ${feed.name}`);
};