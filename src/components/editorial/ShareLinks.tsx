"use client";
import { useState } from "react";

/** Real share actions: native share (where supported), post to X, and copy link with honest feedback. */
export default function ShareLinks({ title, path }: { title: string; path: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const url = () => (typeof window !== "undefined" ? new URL(path, window.location.origin).toString() : path);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url());
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2500);
  };
  const native = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url: url() });
      } catch {
        /* dismissed */
      }
    } else copy();
  };
  const x = () => window.open(`https://x.com/intent/post?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url())}`, "_blank", "noopener,noreferrer");

  return (
    <div className="flex flex-wrap items-center gap-3" aria-label="Share this article">
      <span className="eyebrow text-silver">Share</span>
      <button type="button" onClick={x} className="btn btn-ghost min-h-11 px-4">
        X
      </button>
      <button type="button" onClick={native} className="btn btn-ghost min-h-11 px-4">
        Share
      </button>
      <button type="button" onClick={copy} className="btn btn-ghost min-h-11 px-4">
        Copy link
      </button>
      <span role="status" className="text-xs text-silver">
        {status === "copied" ? "Link copied" : status === "failed" ? "Couldn't copy — copy it from the address bar" : ""}
      </span>
    </div>
  );
}
