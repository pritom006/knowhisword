import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import emblem from "../../../public/brand/emblem.png";

/** Horizontal lockup: the open-book emblem with the KnowHisWords wordmark. */
export function Logo({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5", className)} aria-label="KnowHisWords home">
      <Image src={emblem} alt="" width={52} height={32} priority className="h-8 w-auto" />
      <span
        className={cn(
          "font-display text-[1.35rem] leading-none font-medium tracking-[-0.01em]",
          tone === "light" ? "text-navy" : "text-white",
        )}
      >
        Know<span className={tone === "light" ? "text-gilt-deep" : "text-gilt"}>His</span>Words
      </span>
    </Link>
  );
}
