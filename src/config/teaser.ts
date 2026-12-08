/**
 * TEASER
 *
 * enabled   true  -> the home page opens with the countdown teaser instead of the regular hero.
 * lockdown  true  -> the teaser is the whole site: no menu, no footer, no other pages. Only the
 *                    *.locked.tsx files in src/app are built, and the other pages' images are left
 *                    out of the published site, so any other address shows the teaser too.
 *
 * To open the site again set `lockdown` to false. Set `enabled` to false as well for the regular hero.
 * Keep this file free of anything secret-until-launch: all of it is sent to the visitor's browser.
 */
export const teaser = {
  enabled: true,
  lockdown: true,
  /** The moment the countdown reaches zero: midnight Eastern Time at the start of January 1, 2027. */
  target: "2027-01-01T00:00:00-05:00",
  /** The date as written in the "When" line. */
  dateLabel: "01.01.27",
  headline: "GET READY.",
  /** Replaces the headline once the countdown has reached zero. */
  headlineAfter: "IT'S TIME.",
  /** Labels shown with their answers blacked out. */
  redacted: ["What", "Who", "Where"],
} as const;

/** True while the teaser is the only thing the site shows. */
export const LOCKED: boolean = teaser.enabled && teaser.lockdown;
