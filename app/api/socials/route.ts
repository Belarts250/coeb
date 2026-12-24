import { connection, NextResponse } from "next/server";
import { SOCIAL_CHANNELS, SocialFeedItem } from "@/lib/socials";

function extractTag(block: string, tag: string): string {
  const match = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return match ? match[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").trim() : "";
}

function decodeXmlEntities(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function formatDate(raw: string): string {
  if (!raw) return "";
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return raw;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function parseYouTubeFeed(xml: string): SocialFeedItem[] {
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/gi) ?? [];
  return entries
    .slice(0, 15)
    .map((entry) => {
      const id = extractTag(entry, "yt:videoId");
      const title = decodeXmlEntities(extractTag(entry, "title"));
      const date = formatDate(extractTag(entry, "published"));

      return {
        id: `yt-${id}`,
        platform: "youtube" as const,
        platformLabel: "YOUTUBE",
        handle: SOCIAL_CHANNELS.youtube.handle,
        title,
        date,
        url: `https://www.youtube.com/watch?v=${id}`,
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        videoId: id,
      };
    })
    .filter((item) => Boolean(item.videoId));
}

const DEFAULT_COEB_CHANNEL_ID = "UCdr8ykoxB00DI7ywxpvBuWA";

async function resolveYouTubeChannelId(): Promise<string> {
  const configuredId =
    process.env.YOUTUBE_CHANNEL_ID ||
    process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID ||
    DEFAULT_COEB_CHANNEL_ID;
  return configuredId;
}

export async function GET() {
  await connection();

  let items: SocialFeedItem[] = [];
  let youtubeChannelId = "";

  try {
    youtubeChannelId = await resolveYouTubeChannelId();
    if (youtubeChannelId) {
      const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(youtubeChannelId)}`;
      const response = await fetch(feedUrl, { next: { revalidate: 3600 } });
      if (response.ok) {
        const xml = await response.text();
        items = parseYouTubeFeed(xml);
      }
    }
  } catch {
    items = [];
  }

  return NextResponse.json(
    { items, youtubeChannelId },
    {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
      },
    }
  );
}
