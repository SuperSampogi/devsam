"use client";

import { useState } from "react";
import { site } from "@/data/site";

/**
 * Avatar with graceful fallback: shows the image at
 * site.avatarImage (default /avatar.svg placeholder).
 * Drop a real photo at public/avatar.jpg and set
 * avatarImage to "/avatar.jpg" in src/data/site.ts.
 * If the image ever fails to load, initials are shown instead.
 */
export default function Avatar({ className = "h-16 w-16" }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${className} flex items-center justify-center rounded-full bg-gradient-to-br from-accent to-violet-500 font-serif-display text-2xl text-white`}
        role="img"
        aria-label={site.avatarAlt}
      >
        {site.initials}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={site.avatarImage}
      alt={site.avatarAlt}
      className={`${className} rounded-full object-cover`}
      onError={() => setFailed(true)}
    />
  );
}
