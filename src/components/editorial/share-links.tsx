"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";

export function ShareLinks({
  slug,
  title,
}: {
  slug: string;
  title: string;
}) {
  const [copied, setCopied] = useState(false);
  const url = `${siteConfig.url}/intelligence/${slug}`;

  async function copyLink() {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex flex-wrap gap-3 text-xs">
      <a
        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`}
        className="underline underline-offset-4 hover:text-primary"
        target="_blank"
        rel="noopener noreferrer"
      >
        Share on X
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        className="underline underline-offset-4 hover:text-primary"
        target="_blank"
        rel="noopener noreferrer"
      >
        Share on LinkedIn
      </a>
      <button
        type="button"
        onClick={copyLink}
        className="underline underline-offset-4 hover:text-primary"
      >
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}
