import { NextRequest, NextResponse } from "next/server";

type Platform = "youtube" | "instagram" | "facebook";

const allowedHosts: Record<Platform, string[]> = {
  youtube: [
    "youtube.com",
    "www.youtube.com",
    "m.youtube.com",
    "youtu.be",
  ],
  instagram: ["instagram.com", "www.instagram.com"],
  facebook: [
    "facebook.com",
    "www.facebook.com",
    "m.facebook.com",
    "fb.watch",
    "www.fb.watch",
  ],
};

function isPlatform(value: string | null): value is Platform {
  return value === "youtube" || value === "instagram" || value === "facebook";
}

function getYouTubeThumbnail(url: URL): string | null {
  const segments = url.pathname.split("/").filter(Boolean);
  let videoId: string | null = null;

  if (url.hostname === "youtu.be") {
    videoId = segments[0] ?? null;
  } else if (["embed", "shorts", "live", "v"].includes(segments[0] ?? "")) {
    videoId = segments[1] ?? null;
  } else {
    videoId = url.searchParams.get("v");
  }

  if (!videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
    return null;
  }

  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

function getInstagramShortcode(url: URL): string | null {
  const segments = url.pathname.split("/").filter(Boolean);

  if (
    segments.length >= 2 &&
    ["reel", "reels", "p", "tv"].includes(segments[0]) &&
    /^[a-zA-Z0-9_-]+$/.test(segments[1])
  ) {
    return segments[1];
  }

  return null;
}

function extractFacebookVideoId(
  url: URL,
  mediaId?: string | null
): string | null {
  if (mediaId && /^\d+$/.test(mediaId)) {
    return mediaId;
  }

  const vParam = url.searchParams.get("v");
  if (vParam && /^\d+$/.test(vParam)) {
    return vParam;
  }

  const matches = url.pathname.match(/\/(?:videos|reel|posts)\/(\d+)/);
  return matches?.[1] ?? null;
}

async function resolveInstagramMediaIdByShortcode(
  shortcode: string,
  token: string
): Promise<string | null> {
  const igUserId = process.env.INSTAGRAM_USER_ID;
  if (!igUserId) return null;

  const endpoint = new URL(
    `https://graph.facebook.com/v27.0/${igUserId}/media`
  );
  endpoint.searchParams.set("fields", "id,shortcode,thumbnail_url,media_url");
  endpoint.searchParams.set("limit", "50");
  endpoint.searchParams.set("access_token", token);

  try {
    const res = await fetch(endpoint.toString(), {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;

    const payload: {
      data?: Array<{
        id?: string;
        shortcode?: string;
        thumbnail_url?: string;
        media_url?: string;
      }>;
    } = await res.json();

    const match = payload.data?.find((item) => item.shortcode === shortcode);
    return match?.id ?? null;
  } catch {
    return null;
  }
}

async function getInstagramGraphThumbnail(
  mediaId: string | null,
  shortcode: string
): Promise<string | null> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) {
    return null;
  }

  const resolvedId =
    mediaId && /^\d+$/.test(mediaId)
      ? mediaId
      : await resolveInstagramMediaIdByShortcode(shortcode, token);

  if (!resolvedId) {
    return null;
  }

  const endpoint = new URL(`https://graph.facebook.com/v27.0/${resolvedId}`);
  endpoint.searchParams.set("fields", "thumbnail_url,media_url");
  endpoint.searchParams.set("access_token", token);

  try {
    const res = await fetch(endpoint.toString(), {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;

    const data: { thumbnail_url?: string; media_url?: string } =
      await res.json();
    return data.thumbnail_url ?? data.media_url ?? null;
  } catch {
    return null;
  }
}

async function getFacebookGraphThumbnail(
  videoId: string | null
): Promise<string | null> {
  const token = process.env.FACEBOOK_PAGE_ACCESS_TOKEN;
  if (!token || !videoId) {
    return null;
  }

  const endpoint = new URL(
    `https://graph.facebook.com/v27.0/${videoId}/thumbnails`
  );
  endpoint.searchParams.set("access_token", token);

  try {
    const res = await fetch(endpoint.toString(), {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;

    const data: {
      data?: Array<{ uri?: string; is_preferred?: boolean }>;
    } = await res.json();

    const items = data.data ?? [];
    const preferred = items.find((item) => item.is_preferred && item.uri);
    return preferred?.uri ?? items[0]?.uri ?? null;
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const rawUrl = request.nextUrl.searchParams.get("url");
  const rawPlatform = request.nextUrl.searchParams.get("platform");
  const mediaId = request.nextUrl.searchParams.get("mediaId");

  if (!rawUrl || !isPlatform(rawPlatform)) {
    return NextResponse.json(
      { error: "A valid URL and platform are required." },
      { status: 400 }
    );
  }

  const platform = rawPlatform;

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(rawUrl);
  } catch {
    return NextResponse.json(
      { error: "Invalid URL." },
      { status: 400 }
    );
  }

  if (
    parsedUrl.protocol !== "https:" ||
    !allowedHosts[platform].includes(parsedUrl.hostname)
  ) {
    return NextResponse.json(
      { error: "URL does not match the selected platform." },
      { status: 400 }
    );
  }

  if (platform === "youtube") {
    const thumbnail = getYouTubeThumbnail(parsedUrl);
    if (!thumbnail) {
      return NextResponse.json(
        { error: "Could not extract YouTube video ID." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      platform: "youtube",
      thumbnail,
    });
  }

  if (platform === "instagram") {
    const shortcode = getInstagramShortcode(parsedUrl);
    if (!shortcode) {
      return NextResponse.json(
        { error: "Supported Instagram URLs: /reel/, /p/, or /tv/." },
        { status: 400 }
      );
    }

    const thumbnail = await getInstagramGraphThumbnail(mediaId, shortcode);

    return NextResponse.json({
      platform: "instagram",
      shortcode,
      thumbnail,
    });
  }

  if (platform === "facebook") {
    const videoId = extractFacebookVideoId(parsedUrl, mediaId);
    const thumbnail = await getFacebookGraphThumbnail(videoId);

    return NextResponse.json({
      platform: "facebook",
      videoId,
      thumbnail,
    });
  }

  return NextResponse.json(
    { error: "Unsupported platform." },
    { status: 400 }
  );
}