"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";

import {
  InstagramIcon,
  Facebook01Icon,
  YoutubeIcon,
  PlayIcon,
  ArrowUpRight01Icon,
} from "@hugeicons/core-free-icons";

import {
  videoStories,
  type SocialPlatform,
  type VideoStory,
} from "./video-stories";

const IG_HEADER_HEIGHT = 64;
const FB_HEADER_HEIGHT = 56;

const platforms = [
  {
    id: "all",
    label: "All Videos",
    icon: null,
  },
  {
    id: "instagram",
    label: "Instagram",
    icon: InstagramIcon,
  },
  {
    id: "facebook",
    label: "Facebook",
    icon: Facebook01Icon,
  },
  {
    id: "youtube",
    label: "YouTube",
    icon: YoutubeIcon,
  },
] as const;

function getPlatformIcon(platform: string) {
  switch (platform) {
    case "instagram":
      return InstagramIcon;
    case "facebook":
      return Facebook01Icon;
    case "youtube":
      return YoutubeIcon;
    default:
      return PlayIcon;
  }
}

function getYouTubeThumbnail(url: string): string | null {
  try {
    const parsedUrl = new URL(url);
    const segments = parsedUrl.pathname.split("/").filter(Boolean);
    let videoId = "";

    if (parsedUrl.hostname === "youtu.be") {
      videoId = segments[0] || "";
    } else if (["embed", "shorts", "live", "v"].includes(segments[0] ?? "")) {
      videoId = segments[1] || "";
    } else {
      videoId = parsedUrl.searchParams.get("v") || "";
    }

    if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
      return null;
    }

    return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  } catch {
    return null;
  }
}

function getInstagramShortcode(url: string): string | null {
  const match = url.match(/\/(?:p|reel|reels|tv)\/([^/?#]+)/);
  return match?.[1] ?? null;
}

function getFacebookEmbedSrc(url: string): string | null {
  try {
    const parsedUrl = new URL(url);
    const isDirectVideo =
      /\/(?:videos|reel|watch)\b/.test(parsedUrl.pathname) ||
      parsedUrl.hostname.includes("fb.watch");

    const plugin = isDirectVideo ? "video.php" : "post.php";
    const pluginUrl = new URL(`https://www.facebook.com/plugins/${plugin}`);
    pluginUrl.searchParams.set("href", url);
    pluginUrl.searchParams.set("show_text", "false");
    pluginUrl.searchParams.set("width", "500");

    return pluginUrl.toString();
  } catch {
    return null;
  }
}

function FallbackCard({ platform }: { platform: VideoStory["platform"] }) {
  const PlatformIcon = getPlatformIcon(platform);

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-[#E8D3BD] via-[#C99A72] to-[#743D1D]">
      <div className="text-center text-white">
        <HugeiconsIcon icon={PlatformIcon} size={42} />
        <p className="mt-2 text-xs font-semibold capitalize">
          {platform} video
        </p>
        <p className="mt-1 text-[10px] text-white/80">
          Preview unavailable
        </p>
      </div>
    </div>
  );
}

function VideoThumbnail({
  video,
  isFirst,
}: {
  video: VideoStory;
  isFirst: boolean;
}) {
  const [imageError, setImageError] = useState(false);

  if (video.platform === "youtube") {
    const thumbnail = getYouTubeThumbnail(video.videoUrl);

    if (!thumbnail || imageError) {
      return <FallbackCard platform="youtube" />;
    }

    return (
      <Image
        src={thumbnail}
        alt={`${video.title} thumbnail`}
        fill
        loading={isFirst ? "eager" : "lazy"}
        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
        onError={() => setImageError(true)}
        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
      />
    );
  }

  if (video.platform === "instagram") {
    const shortcode = getInstagramShortcode(video.videoUrl);

    if (!shortcode) {
      return <FallbackCard platform="instagram" />;
    }

    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#E8D3BD]">
        <iframe
          title={`${video.title} Instagram preview`}
          src={`https://www.instagram.com/reel/${shortcode}/embed/`}
          loading="lazy"
          allowFullScreen
          scrolling="no"
          className="absolute left-0 w-full border-0"
          style={{
            top: -IG_HEADER_HEIGHT,
            height: `calc(100% + ${IG_HEADER_HEIGHT}px + 200px)`,
          }}
        />
      </div>
    );
  }

  if (video.platform === "facebook") {
    const embedSrc = getFacebookEmbedSrc(video.videoUrl);

    if (!embedSrc) {
      return <FallbackCard platform="facebook" />;
    }

    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#E8D3BD]">
        <iframe
          title={`${video.title} Facebook preview`}
          src={embedSrc}
          loading="lazy"
          allowFullScreen
          scrolling="no"
          className="absolute left-0 w-full border-0"
          style={{
            top: -FB_HEADER_HEIGHT,
            height: `calc(100% + ${FB_HEADER_HEIGHT}px + 140px)`,
          }}
        />
      </div>
    );
  }

  return <FallbackCard platform={video.platform} />;
}

function openOriginalVideo(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

export default function VideoStories({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const [activePlatform, setActivePlatform] =
    useState<SocialPlatform>("all");
  const PageHeading = headingLevel;

  const filteredVideos = useMemo(() => {
    if (activePlatform === "all") {
      return videoStories;
    }

    return videoStories.filter(
      (video) => video.platform === activePlatform
    );
  }, [activePlatform]);

  return (
    <section className="min-h-screen bg-[#F2E3D2] text-[#2C1D13]">
      <div className="mx-auto flex max-w-[1600px]">
        {/* LEFT SIDEBAR */}
        <aside className="hidden w-62.5 shrink-0 border-r border-[#743D1D]/15 px-6 py-10 md:block">
          <div className="space-y-2">
            {platforms.map((platform) => {
              const Icon = platform.icon;
              const isActive = activePlatform === platform.id;

              return (
                <button
                  key={platform.id}
                  onClick={() =>
                    setActivePlatform(platform.id as SocialPlatform)
                  }
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-[#743D1D] text-white shadow-lg shadow-[#743D1D]/15"
                      : "text-[#743D1D] hover:bg-[#743D1D]/10"
                  }`}
                >
                  {Icon ? (
                    <HugeiconsIcon icon={Icon} size={21} />
                  ) : (
                    <HugeiconsIcon icon={PlayIcon} size={21} />
                  )}

                  {platform.label}
                </button>
              );
            })}
          </div>

          <div className="mt-14 rounded-2xl bg-[#E8D3BD] p-5">
            <p className="text-sm font-bold">
              Real People. Real Results.
            </p>

            <p className="mt-2 text-xs leading-6 text-[#743D1D]/75">
              Watch fitness journeys, workout tips and inspiring
              transformations from our community.
            </p>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <div className="min-w-0 flex-1 px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
          {/* MOBILE PLATFORM FILTER */}
          <div className="no-scrollbar mb-8 flex gap-2 overflow-x-auto pb-2 md:hidden">
            {platforms.map((platform) => {
              const Icon = platform.icon;
              const isActive = activePlatform === platform.id;

              return (
                <button
                  key={platform.id}
                  onClick={() =>
                    setActivePlatform(platform.id as SocialPlatform)
                  }
                  className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#743D1D] text-white"
                      : "bg-white/60 text-[#743D1D]"
                  }`}
                >
                  {Icon && <HugeiconsIcon icon={Icon} size={17} />}

                  {platform.label}
                </button>
              );
            })}
          </div>

          {/* SECTION HEADING */}
          <div className="mb-7 flex items-end justify-between">
            <div>
              <PageHeading className="text-xl font-bold sm:text-2xl">
                {activePlatform === "all"
                  ? "Latest Videos"
                  : `${
                      platforms.find(
                        (platform) => platform.id === activePlatform
                      )?.label
                    } Videos`}
              </PageHeading>
            </div>
          </div>

          {/* VIDEO GRID */}
          {filteredVideos.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
            >
              {filteredVideos.map((video, index) => {
                const PlatformIcon = getPlatformIcon(video.platform);

                return (
                  <motion.article
                    layout
                    key={video.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: index * 0.05,
                    }}
                    className="group overflow-hidden rounded-2xl border border-[#743D1D]/10 bg-[#FBF5EE] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#743D1D]/10"
                  >
                    {/* THUMBNAIL */}
                    <div className="relative aspect-16/10 w-full overflow-hidden bg-[#E8D3BD]">
                      <VideoThumbnail video={video} isFirst={index === 0} />

                      <button
                        type="button"
                        onClick={() =>
                          openOriginalVideo(video.videoUrl)
                        }
                        className="absolute inset-0 z-10 flex items-center justify-center bg-linear-to-t from-[#2C1D13]/75 via-transparent to-[#2C1D13]/10 text-left"
                        aria-label={`Watch ${video.title} on ${video.platform}`}
                      >
                        <span className="absolute left-4 top-4 rounded-full bg-[#F2E3D2] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#743D1D]">
                          {video.category}
                        </span>

                        <span className="absolute bottom-4 right-4 rounded-md bg-black/60 px-2 py-1 text-xs font-semibold text-white">
                          {video.duration}
                        </span>

                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-[#743D1D] shadow-xl transition-transform duration-300 group-hover:scale-110">
                          <HugeiconsIcon icon={PlayIcon} size={25} />
                        </span>

                        <span className="absolute bottom-4 left-4 flex items-center gap-2 text-xs font-semibold capitalize text-white">
                          <HugeiconsIcon icon={PlatformIcon} size={17} />
                          {video.platform}
                        </span>
                      </button>
                    </div>

                    {/* VIDEO DETAILS */}
                    <div className="p-5">
                      <h3 className="text-lg font-bold transition-colors group-hover:text-[#9C582C]">
                        {video.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#743D1D]/65">
                        {video.description}
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          openOriginalVideo(video.videoUrl)
                        }
                        className="mt-5 flex items-center gap-2 text-sm font-bold text-[#743D1D] transition-all hover:gap-3"
                      >
                        Watch Video

                        <HugeiconsIcon
                          icon={ArrowUpRight01Icon}
                          size={17}
                        />
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#743D1D]/30 py-20 text-center">
              <p className="text-lg font-bold">
                No videos found
              </p>

              <p className="mt-2 text-sm text-[#743D1D]/65">
                Try selecting another platform.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
