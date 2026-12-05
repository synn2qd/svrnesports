"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import type { ProductImage } from "@/lib/types";

/** Product page gallery: stacked large images on desktop, swipeable with thumbnails on mobile. */
export default function ProductGallery({ images }: { images: ProductImage[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const go = (i: number) => {
    const el = track.current?.children[i] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    setActive(i);
  };
  const onScroll = () => {
    const t = track.current;
    if (t) setActive(Math.round(t.scrollLeft / t.clientWidth));
  };
  const isPhoto = (src: string) => src.includes("detail");

  return (
    <div>
      {/* Mobile: swipe */}
      <div className="md:hidden">
        <div ref={track} onScroll={onScroll} className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]" aria-label="Product photos" tabIndex={0}>
          {images.map((img) => (
            <div key={img.src} className={`aspect-[4/5] w-full shrink-0 snap-start ${isPhoto(img.src) ? "bg-black" : "bg-[#e9e9e7]"}`}>
              <img src={img.src} alt={img.alt} className={`h-full w-full ${isPhoto(img.src) ? "object-cover" : "object-contain p-[5%]"}`} />
            </div>
          ))}
        </div>
        <div className="mt-3 flex gap-2" role="group" aria-label="Choose photo">
          {images.map((img, i) => (
            <button key={img.src} type="button" onClick={() => go(i)} aria-label={`Photo ${i + 1} of ${images.length}`} aria-current={active === i} className={`h-14 w-12 overflow-hidden border ${active === i ? "border-white" : "border-dark-grey"} ${isPhoto(img.src) ? "bg-black" : "bg-[#e9e9e7]"}`}>
              <img src={img.src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
      {/* Desktop: editorial stack */}
      <div className="hidden gap-3 md:grid md:grid-cols-2">
        {images.map((img, i) => (
          <div key={img.src} className={`${i < 2 ? "aspect-[4/5]" : "aspect-[4/5]"} overflow-hidden ${isPhoto(img.src) ? "bg-black" : "bg-[#e9e9e7]"}`}>
            <img src={img.src} alt={img.alt} loading={i < 2 ? "eager" : "lazy"} className={`h-full w-full transition-transform duration-700 hover:scale-[1.03] ${isPhoto(img.src) ? "object-cover" : "object-contain p-[5%]"}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
