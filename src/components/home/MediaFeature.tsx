import Link from "next/link";
import { creators, media } from "@/content/creators";
import { MaskedHeadline, Reveal } from "@/components/motion/Reveal";
import MediaGrid from "@/components/editorial/MediaGrid";
import { Arrow } from "@/components/apparel/ShopLink";

/** SOVEREIGN MEDIA on the homepage. Shows real content when it exists; otherwise one intentional launch statement. */
export default function MediaFeature() {
  const has = media.length > 0 || creators.length > 0;
  return (
    <section aria-labelledby="media-heading" className="relative overflow-hidden bg-graphite py-20 md:py-28">
      <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[42%] bg-black [clip-path:polygon(30%_0,100%_0,100%_100%,0_100%)] md:block" />
      <div className="wrap relative grid gap-12 md:grid-cols-[1.2fr_1fr] md:items-end">
        <div>
          <p className="eyebrow text-silver">Entertainment</p>
          <div id="media-heading">
            <MaskedHeadline lines={["SOVEREIGN", "MEDIA"]} className="display mt-4 text-[clamp(4rem,11vw,10rem)]" />
          </div>
        </div>
        <Reveal className="flex flex-col gap-8">
          <p className="body-copy text-silver">
            {has
              ? "Streams, videos and stories from the people who carry the crown."
              : "Creators, live streams, original video and short-form stories from inside the organization. SOVEREIGN MEDIA launches alongside our first competitive season."}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/creators/" className="btn btn-solid">
              Explore creators <Arrow />
            </Link>
            <Link href="/contact/?type=creator" className="btn btn-ghost">
              Become a creator
            </Link>
          </div>
        </Reveal>
      </div>
      {media.length > 0 && (
        <div className="wrap relative mt-14">
          <MediaGrid items={media.slice(0, 3)} />
        </div>
      )}
    </section>
  );
}
