import { pageMetadata } from "@/lib/seo";
import VideoStoriesClient from "./video-stories-client";

export const metadata = pageMetadata("Fitness Stories & Coaching Videos", "Watch fitness and wellness stories from Beast Fit Global and explore guidance from our coaching community.", "/video-stories");

export default function VideoStoriesPage() {
  return <main><VideoStoriesClient headingLevel="h1" /></main>;
}
