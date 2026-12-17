import Image from "next/image";
import Link from "next/link";
import { careGuideAvatar, careGuidePath } from "@/content/care-guide";

/** Compact Golden Care Guide card for the Health & Care hub and its articles. */
export function CareGuideCallout({ className = "mt-10" }: { className?: string }) {
  return (
    <aside aria-labelledby="care-guide-callout-heading" data-pagefind-ignore="" className={className}>
      <Link
        href={careGuidePath}
        className="flex items-center gap-4 rounded-2xl border border-[var(--gc-gold)] bg-[#fbf3e1] p-3 text-inherit no-underline transition-colors hover:bg-[#f7ebcf] sm:gap-5 sm:p-4"
      >
        <span className="relative block h-20 w-20 shrink-0 overflow-hidden rounded-full border-[3px] border-[var(--gc-gold)] sm:h-24 sm:w-24">
          <Image
            src={careGuideAvatar}
            alt=""
            fill
            sizes="96px"
            className="object-cover"
          />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[0.7rem] font-semibold tracking-[0.14em] text-[#8e2c3f] uppercase">
            AI Care Guide · Not a vet
          </span>
          <span id="care-guide-callout-heading" className="mt-1 block font-serif text-xl leading-6 text-[#1f3d2e]">
            Meet the Golden Care Guide
          </span>
          <span className="mt-1 block text-sm leading-6 text-[var(--gc-brown-soft)]">
            Natural care options and everyday wellness ideas to talk over with your vet.
          </span>
          <span className="mt-1.5 block text-sm font-semibold text-[#1f3d2e] underline underline-offset-4">
            Visit the Golden Care Guide <span aria-hidden="true">→</span>
          </span>
        </span>
      </Link>
    </aside>
  );
}
