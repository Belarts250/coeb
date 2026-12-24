import { connection, NextResponse } from "next/server";

export type YouTubeVideo = {
  id: string;
  title: string;
  published: string;
  url: string;
  thumbnail: string;
};

function extractTag(block: string, tag: string): string {
  const match = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return match ? match[1].trim() : "";
}

function decodeXmlEntities(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function parseYouTubeFeed(xml: string): YouTubeVideo[] {
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/gi) ?? [];
  return entries.slice(0, 6).map((entry) => {
    const id = extractTag(entry, "yt:videoId");
    const title = decodeXmlEntities(extractTag(entry, "title"));
    const publishedRaw = extractTag(entry, "published");
    const published = publishedRaw
      ? new Date(publishedRaw).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        })
      : "";

    return {
      id,
      title,
      published,
      url: `https://www.youtube.com/watch?v=${id}`,
      thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    };
  }).filter((video) => Boolean(video.id));
}

async function resolveChannelId(): Promise<string> {
  return (
    process.env.YOUTUBE_CHANNEL_ID ||
    process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID ||
    "UCdr8ykoxB00DI7ywxpvBuWA"
  );
}

export async function GET() {
  await connection();
  const channelId = await resolveChannelId();

  if (!channelId) {
    return NextResponse.json(
      { videos: [], configured: false },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    );
  }

  try {
    const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`;
    const response = await fetch(feedUrl, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return NextResponse.json({ videos: [], configured: true }, { status: 200 });
    }

    const xml = await response.text();
    const videos = parseYouTubeFeed(xml);

    return NextResponse.json(
      { videos, configured: true },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    );
  } catch {
    return NextResponse.json({ videos: [], configured: true }, { status: 200 });
  }
}
