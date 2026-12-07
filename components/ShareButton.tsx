"use client";

import Image from "next/image";
import { useState } from "react";

/** The share icon in the product header: native share sheet, or copy the link. */
export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title, url }).catch(() => {});
    } else {
      await navigator.clipboard?.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }
  return (
    <button
      type="button"
      onClick={share}
      aria-label={copied ? "Link copied" : `Share ${title}`}
      className="flex size-6 items-center justify-center rounded-card focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      <Image src="/icons/share.svg" alt="" width={20} height={17} />
    </button>
  );
}
