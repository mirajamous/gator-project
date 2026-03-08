# Gator – RSS Feed Aggregator CLI

**Gator** is a terminal-based RSS feed aggregator that lets you follow feeds, fetch posts, and browse the latest content directly in your CLI.  

Built with TypeScript, Node.js, and PostgreSQL.  

---

## Features

- Add and follow RSS feeds.  
- Automatically fetch posts from feeds at configurable intervals.  
- Store posts in a database and browse the latest content.  
- Simple CLI interface with multiple commands.  

---

## Requirements

- Node.js (v20+ recommended)  
- npm  
- PostgreSQL (v16+)  
- `pgcrypto` extension enabled in PostgreSQL (for UUIDs)  

---

## Setup

1. **Clone the repo**:

```bash
git clone https://github.com/<your-username>/gator.git
cd gator
```

2. **Install dependencies**:

```bash
npm install
```
3. **Set up PostgreSQL database**:
```bash
CREATE DATABASE gator;
\c gator
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
```

4. **Create .gatorconfig.json in your home directory**:
```bash
{
  "db_url": "postgres://postgres:postgres@localhost:5432/gator?sslmode=disable",
  "current_user_name": "your-username"
}
```

5. **Run migrations or create tables manually using your schema: users, feeds, feed_follows, posts.**
---
## Running the CLI

Use npm run start <command> [args] to interact with the program.

## Commands

Register a user:

```bash
npm run start register <username>
```
Login as a user:
```bash
npm run start login <username>
```
Add a feed:
```bash
npm run start addfeed "Feed Name" "Feed URL"
```
Follow a feed:
```bash
npm run start follow "Feed URL"
```
Browse latest posts:
```bash
npm run start browse [limit]
```
Run aggregator to fetch posts periodically:
```bash
npm run start agg 1m
```
Unfollow a feed:
```bash
npm run start unfollow "Feed URL"
```
List all feeds:
```bash
npm run start listfeeds
```
Show all users:
```bash
npm run start users
```
---
### Database Schema Overview

- users: Stores registered users.

- feeds: Stores RSS feed information.

- feed_follows: Tracks which user follows which feed.

- posts: Stores fetched posts from feeds.
---

## Contributing

- Fork the repo.

- Create a new branch: git checkout -b feature-name.

- Make your changes.

- Commit your changes: git commit -m "Add feature".

- Push to your branch: git push origin feature-name.

- Open a Pull Request.
