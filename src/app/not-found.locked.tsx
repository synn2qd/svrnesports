import { site } from "@/config/site";
import TeaserHero from "@/components/home/TeaserHero";

// While the site is locked, every address that is not the home page shows the teaser as well.
export default function LockedNotFound() {
  return <TeaserHero name={site.name} established={site.established} />;
}
