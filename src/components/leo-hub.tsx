"use client";

import Link from "next/link";
import { useState } from "react";
import { LiteYouTube } from "@/components/tools/lite-youtube";
import { textLinkClass } from "@/components/tools/tool-page";
import { leoTopics, type LeoTopic, type LeoVideo } from "@/data/leo-videos";

type Filter = "All" | LeoTopic;

const gearLabel = (path: string) => (path.startsWith("/gear") ? "Shop the gear" : "Shop");

export function LeoHub({ videos }: { videos: readonly LeoVideo[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? videos : videos.filter((video) => video.topic === filter);
  const tabs: { id: Filter; label: string }[] = [
    { id: "All", label: `All (${videos.length})` },
    ...leoTopics.map((topic) => ({ id: topic, label: topic })),
  ];

  return (
    <div>
      <div role="group" aria-label="Filter Shorts by topic" className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const active = tab.id === filter;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(tab.id)}
              className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors ${
                active
                  ? "border-[var(--gc-brown-deep)] bg-[var(--gc-brown-deep)] text-[var(--gc-surface)]"
                  : "border-[var(--gc-line)] bg-white/70 text-[var(--gc-brown-deep)] hover:border-[var(--gc-gold)]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "Short" : "Shorts"}
      </p>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {shown.map((video) => (
          <li key={video.id}>
            <LiteYouTube video={video} compact>
              {video.relatedGuide || video.relatedGear ? (
                <p className="mt-2 flex flex-col gap-1 border-t border-[var(--gc-line)] pt-2 text-sm">
                  {video.relatedGuide ? (
                    <Link href={video.relatedGuide} className={textLinkClass}>
                      Read the guide
                      <span className="sr-only"> for {video.title}</span>
                    </Link>
                  ) : null}
                  {video.relatedGear ? (
                    <Link href={video.relatedGear} className={textLinkClass}>
                      {gearLabel(video.relatedGear)}
                      <span className="sr-only"> for {video.title}</span>
                    </Link>
                  ) : null}
                </p>
              ) : null}
            </LiteYouTube>
          </li>
        ))}
      </ul>
    </div>
  );
}
