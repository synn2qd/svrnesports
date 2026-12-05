import type { Creator, MediaItem } from "@/lib/types";

/**
 * SOVEREIGN MEDIA — creators and content. Only add real, published people and content.
 *
 * Creator example:
 * { name: "Alias", photo: "/creators/alias.jpg", focus: "Fortnite streamer", bio: "…",
 *   socials: [{ label: "Twitch", url: "https://twitch.tv/alias" }] }
 *
 * Media examples:
 * { title: "DROP 001 — behind the scenes", kind: "youtube", ref: "VIDEO_ID", date: "2027-02-01" }
 * { title: "Live: scrims", kind: "twitch", ref: "channelname" }
 * { title: "Sleeve print close-up", kind: "short", ref: "https://www.tiktok.com/@…/video/…" }
 * { title: "SOVEREIGN media kit", kind: "release", ref: "https://…" }
 */
export const creators: Creator[] = [];
export const media: MediaItem[] = [];

export const creatorRecruitment = {
  open: true,
  text: "We are building a small roster of creators who live competitive gaming and culture. Streamers, video creators and short-form storytellers can apply through the contact page.",
};
