import { Suspense } from "react";
import { pageMeta } from "@/lib/seo";
import { activeSocials, contact } from "@/config/site";
import { inquiryTypes } from "@/content/brand";
import PageIntro from "@/components/layout/PageIntro";
import ContactForm from "@/components/forms/ContactForm";

export const metadata = pageMeta("Contact", "Contact SOVEREIGN for general questions, partnerships, apparel support, competitive and creator recruitment, and media.", "/contact/");

export default function ContactPage() {
  const socials = activeSocials();
  return (
    <>
      <PageIntro eyebrow="Contact" title={["Get in", "touch."]} />
      <section className="pb-28">
        <div className="wrap grid gap-16 lg:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col gap-10">
            <div>
              <h2 className="eyebrow mb-4 text-silver">We can help with</h2>
              <ul className="border-t border-dark-grey">
                {inquiryTypes.map((t) => (
                  <li key={t.value} className="display border-b border-dark-grey py-3 text-2xl md:text-3xl">
                    {t.label}
                  </li>
                ))}
              </ul>
            </div>
            {(contact.email || socials.length > 0) && (
              <div className="text-sm text-silver">
                {contact.email && (
                  <p>
                    Email:{" "}
                    <a href={`mailto:${contact.email}`} className="u-link text-white">
                      {contact.email}
                    </a>
                  </p>
                )}
              </div>
            )}
          </div>
          <Suspense fallback={null}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
