import { activeSocials, shopify, site } from "@/config/site";
import { MaskedHeadline, Reveal } from "@/components/motion/Reveal";
import { Arrow } from "@/components/apparel/ShopLink";

export default function Community() {
  const socials = activeSocials();
  return (
    <section aria-labelledby="community-heading" className="relative overflow-hidden border-t border-dark-grey bg-obsidian py-20 md:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div>
          <p className="eyebrow text-silver">Community</p>
          <div id="community-heading">
            <MaskedHeadline lines={[site.hashtag]} className="display mt-6 break-all text-[clamp(3.75rem,12vw,11rem)]" />
          </div>
        </div>
        <Reveal className="flex flex-col gap-10">
          <div>
            <h3 className="display text-4xl">Be first in line.</h3>
            <p className="body-copy mt-4 text-silver">
              First word on roster announcements, apparel drops and everything SOVEREIGN MEDIA releases. Early-access signups are handled securely by the official SOVEREIGN store.
            </p>
            <a href={shopify.earlyAccessUrl} rel="noopener" className="btn btn-solid mt-8">
              Join early access <Arrow />
            </a>
          </div>
          <div className="border-t border-dark-grey pt-6">
            <p className="eyebrow mb-4 text-silver">Follow</p>
            {socials.length ? (
              <ul className="flex flex-wrap gap-x-8 gap-y-3">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="display u-link text-3xl">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-silver">Official social channels will be listed here as they go live.</p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
