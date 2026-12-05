import localFont from "next/font/local";

// Self-hosted, Latin-subset fonts (SIL Open Font License) — no third-party font requests.
export const anton = localFont({
  src: "../fonts/Anton-Regular.woff2",
  variable: "--font-anton",
  display: "swap",
  weight: "400",
});

export const inter = localFont({
  src: [
    { path: "../fonts/Inter-Regular.woff2", weight: "400" },
    { path: "../fonts/Inter-Medium.woff2", weight: "500" },
    { path: "../fonts/Inter-SemiBold.woff2", weight: "600" },
    { path: "../fonts/Inter-Bold.woff2", weight: "700" },
  ],
  variable: "--font-inter",
  display: "swap",
});
