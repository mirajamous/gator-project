ALTER TABLE "feed_follows" DROP CONSTRAINT "feed_follows_user_id_feed_id_unique";--> statement-breakpoint
ALTER TABLE "feeds" ADD COLUMN "last_fetched_at" timestamp;