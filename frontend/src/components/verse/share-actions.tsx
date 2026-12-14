"use client";

import { Check, Link2, Share2 } from "lucide-react";
import { useState, useSyncExternalStore } from "react";

const noop = () => () => {};

export function ShareActions({ title, path }: { title: string; path: string }) {
  const [copied, setCopied] = useState(false);
  const canShare = useSyncExternalStore(
    noop,
    () => "share" in navigator,
    () => false,
  );

  const url = () => new URL(path, window.location.origin).toString();

  const copy = async () => {
    await navigator.clipboard.writeText(url());
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={copy}
        className="inline-flex h-9 items-center gap-2 rounded-md px-3 text-sm font-medium text-navy-500 hover:bg-navy/5 hover:text-navy"
      >
        {copied ? <Check className="size-4 text-success" aria-hidden /> : <Link2 className="size-4" aria-hidden />}
        {copied ? "Link copied" : "Copy link"}
      </button>
      {canShare && (
        <button
          type="button"
          onClick={() => navigator.share({ title, url: url() }).catch(() => {})}
          className="inline-flex h-9 items-center gap-2 rounded-md px-3 text-sm font-medium text-navy-500 hover:bg-navy/5 hover:text-navy"
        >
          <Share2 className="size-4" aria-hidden />
          Share
        </button>
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? "Link copied to clipboard" : ""}
      </span>
    </div>
  );
}
