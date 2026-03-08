import {
  runCommand,
  registerCommand,
  handlerLogin,
  handlerRegister,
  CommandsRegistry,
  handlerReset,
  handlerUsers,
  handlerAgg,
  handlerAddFeed,
  handlerListFeeds,
  handlerFollow,
   handlerFollowing,
   middlewareLoggedIn,
   handlerUnfollow,
   handlerBrowse
} from "./commands";

async function main() {
  const registry: CommandsRegistry = {};

  // register commands
  registerCommand(registry, "login", handlerLogin);
  registerCommand(registry, "register", handlerRegister);
  registerCommand(registry, "reset", handlerReset);
  registerCommand(registry, "users", handlerUsers);
  registerCommand(registry, "agg", handlerAgg);
  registerCommand(registry, "feeds", handlerListFeeds);
  registerCommand(registry,"browse", handlerBrowse);
  // registerCommand(registry, "addfeed", handlerAddFeed);
  // registerCommand(registry, "follow", handlerFollow);
  // registerCommand(registry, "following", handlerFollowing);
  registerCommand(registry, "addfeed", middlewareLoggedIn(handlerAddFeed));
  registerCommand(registry, "follow", middlewareLoggedIn(handlerFollow));
  registerCommand(registry, "following", middlewareLoggedIn(handlerFollowing));
  registerCommand(registry, "unfollow", middlewareLoggedIn(handlerUnfollow));
  
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("No command provided");
    process.exit(1);
  }

  const cmdName = args[0];
  const cmdArgs = args.slice(1);

  try {
    await runCommand(registry, cmdName, ...cmdArgs);
  } catch (err: any) {
    console.error("Error:", err.message);
    process.exit(1);
  }

  process.exit(0);

  
}

main();