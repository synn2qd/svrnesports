import type { EventItem, Result, Team } from "@/lib/types";

/**
 * TEAMS — one entry per competitive division. Edit freely; nothing here is invented:
 * players, results and events stay empty until they are official.
 * "Fortnite" is a trademark of Epic Games, used here only to name the game we compete in.
 */
export const teams: Team[] = [
  {
    slug: "fortnite",
    game: "Fortnite",
    status: "in-development",
    statusLabel: "Division in development",
    region: "North America",
    intro:
      "Fortnite is SOVEREIGN's first competitive division. We are building it deliberately — the right players, proper preparation and presentation worthy of the name — and will announce the roster when it is official.",
    focus: [
      { title: "Players first", text: "We are looking for competitors with the discipline to improve every week, not just the mechanics to win a game." },
      { title: "Built to last", text: "A long-term division with structure, review and support — not a roster assembled for one event." },
      { title: "Presented properly", text: "Every SOVEREIGN player competes in our apparel and is represented with the same care as our brand." },
    ],
    players: [],
    socials: [],
  },
];

/** Verified results only. */
export const results: Result[] = [];

/** Confirmed upcoming events only. */
export const events: EventItem[] = [];

export const recruitment = {
  open: true,
  headline: "Earn the crown.",
  text: "We are scouting competitive Fortnite players in North America. If you have the results and the work ethic, introduce yourself.",
};
