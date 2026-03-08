// src/lib/rss/fetchFeed.ts
import { XMLParser } from "fast-xml-parser";

export type RSSItem = { title: string; link: string; description: string; pubDate: string; };
export type RSSFeed = { channel: { title: string; link: string; description: string; item: RSSItem[]; }; };

export async function fetchFeed(feedURL: string): Promise<RSSFeed> {
  const response = await fetch(feedURL, { headers: { "User-Agent": "gator" } });

  if (!response.ok) throw new Error(`Failed to fetch feed: ${response.statusText}`);

  const xmlText = await response.text();

  const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_" });
  const parsed = parser.parse(xmlText);

  if (!parsed.rss || !parsed.rss.channel) throw new Error("Invalid RSS feed: missing channel");

  const channel = parsed.rss.channel;
  const channelTitle = channel.title ?? "";
  const channelLink = channel.link ?? "";
  const channelDescription = channel.description ?? "";

  let items: RSSItem[] = [];
  if (channel.item) {
    if (Array.isArray(channel.item)) items = channel.item;
    else items = [channel.item];

    items = items
      .filter((i) => i.title && i.link && i.description && i.pubDate)
      .map((i) => ({ title: i.title, link: i.link, description: i.description, pubDate: i.pubDate }));
  }

  return { channel: { title: channelTitle, link: channelLink, description: channelDescription, item: items } };
}