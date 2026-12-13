export type SocialPlatform =
  | "all"
  | "instagram"
  | "facebook"
  | "youtube";

export interface VideoStory {
  id: string;
  title: string;
  description: string;
  platform: Exclude<SocialPlatform, "all">;
  videoUrl: string;
  mediaId?: string;
  duration: string;
  category: string;
}

export const videoStories: VideoStory[] = [
  {
    id: "1",
    title: "Full Body Transformation",
    description: "A client's journey towards a healthier lifestyle.",
    platform: "youtube",
    videoUrl: "https://www.youtube.com/watch?v=fWXSG6qIbOI",
    duration: "04:32",
    category: "Transformation",
  },
  {
    id: "2",
    title: "Daily Workout Motivation",
    description: "Stay consistent and keep pushing your limits.",
    platform: "instagram",
    videoUrl: "https://www.instagram.com/reel/Dg0GHWAxFpc/",
    duration: "00:45",
    category: "Motivation",
  },
  {
    id: "3",
    title: "Healthy Lifestyle Tips",
    description: "Simple habits that can make a big difference.",
    platform: "facebook",
    videoUrl:
      "https://www.facebook.com/facebook/videos/find-your-people-on-facebook/971453138580023/",
    duration: "02:18",
    category: "Nutrition",
  },
  {
    id: "4",
    title: "Strength Training Basics",
    description: "Build strength with the right training approach.",
    platform: "youtube",
    videoUrl: "https://www.youtube.com/watch?v=fWXSG6qIbOI",
    duration: "06:12",
    category: "Workout",
  },
  {
    id: "5",
    title: "Quick Fitness Tips",
    description: "Small changes to improve your daily fitness routine.",
    platform: "instagram",
    videoUrl: "https://www.instagram.com/reel/Dg0GHWAxFpc/",
    duration: "00:38",
    category: "Fitness Tips",
  },
  {
    id: "6",
    title: "Client Success Story",
    description: "Real progress comes from consistency and patience.",
    platform: "facebook",
    videoUrl:
      "https://www.facebook.com/facebook/videos/find-your-people-on-facebook/971453138580023/",
    duration: "03:45",
    category: "Transformation",
  },
];