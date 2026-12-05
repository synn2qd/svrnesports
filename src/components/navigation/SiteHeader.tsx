"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Emblem from "@/components/brand/Emblem";
import { primaryNav } from "@/config/navigation";
import { shopify, site } from "@/config/site";
import { shopHref } from "@/lib/shop";

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M4 8h16l-1.2 13H5.2L4 8Z" />
      <path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8" />
    </svg>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const overlay = pathname === "/" && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
        overlay ? "border-b border-transparent bg-transparent mix-blend-difference" : "border-b border-dark-grey bg-obsidian"
      }`}
    >
      <nav className="wrap flex h-[var(--sv-header-h)] items-center justify-between gap-6" aria-label="Main">
        <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} — home`}>
          <Emblem className="h-7 w-auto text-white md:h-8" />
          <span className="display hidden text-2xl tracking-wide sm:inline">SOVEREIGN</span>
        </Link>

        <ul className="hidden items-center gap-7 xl:flex">
          {primaryNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`eyebrow u-link text-[0.72rem] ${isActive(item.href) ? "text-white [background-size:100%_1px]" : "text-silver hover:text-white"}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={shopHref()} rel="noopener" className="btn btn-ghost hidden min-h-10 px-4 text-[0.7rem] sm:inline-flex">
            Shop now
            <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5" /></svg>
          </a>
          <a href={shopify.storefrontUrl} className="grid h-11 w-11 place-items-center text-white hover:text-silver" aria-label="Open the SOVEREIGN store" rel="noopener">
            <BagIcon />
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-6" aria-hidden="true">
              <span className={`absolute left-0 h-[2px] w-6 bg-white transition-transform duration-300 ${open ? "top-[5px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[2px] w-6 bg-white transition-transform duration-300 ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-[var(--sv-header-h)] z-40 flex flex-col justify-between overflow-y-auto bg-obsidian xl:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <ul className="wrap flex flex-col pt-8">
              {[...primaryNav.map((n) => ({ ...n, external: false })), { label: "CONTACT", href: "/contact/", external: false }, { label: "SHOP NOW", href: shopHref(), external: true }].map(
                (item, i) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.05, duration: 0.5 }}
                    className="border-b border-dark-grey"
                  >
                    {item.external ? (
                      <a href={item.href} rel="noopener" className="display flex items-center justify-between py-4 text-[clamp(2.25rem,10vw,3.5rem)]">
                        {item.label}
                        <span className="eyebrow text-silver">Store</span>
                      </a>
                    ) : (
                      <Link href={item.href} className={`display block py-4 text-[clamp(2.25rem,10vw,3.5rem)] ${isActive(item.href) ? "text-white" : "text-silver"}`}>
                        {item.label}
                      </Link>
                    )}
                  </motion.li>
                ),
              )}
            </ul>
            <div className="wrap flex items-end justify-between py-8">
              <p className="eyebrow text-silver">{site.slogan}</p>
              <p className="eyebrow">{site.hashtag}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
