import Link from "next/link";
import Emblem from "@/components/brand/Emblem";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[100svh] items-end overflow-hidden bg-black pb-16 pt-32">
      <Emblem className="pointer-events-none absolute -right-[10%] top-[12%] h-auto w-[70%] text-graphite" />
      <div className="wrap relative z-[2]">
        <p className="eyebrow text-silver">Error 404</p>
        <h1 className="display mt-4 text-[clamp(5rem,20vw,20rem)] leading-[0.8]">Lost the crown.</h1>
        <p className="body-copy mt-6 max-w-md text-silver">This page doesn&rsquo;t exist, or it has moved.</p>
        <Link href="/" className="btn btn-solid mt-10">
          Back to SOVEREIGN
        </Link>
      </div>
    </section>
  );
}
