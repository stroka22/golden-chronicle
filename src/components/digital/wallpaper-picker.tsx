"use client";

import { useState } from "react";
import { wallpaperDevices, type WallpaperDevice } from "@/lib/digital/picks";
import type { WallpaperStyle } from "@/lib/digital/wallpaper";

export type WallpaperPhoto = { id: string; thumb: string; caption: string | null };

const choiceClass =
  "inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-sm font-semibold has-[:checked]:border-[#1F3D2E] has-[:checked]:bg-[#1F3D2E] has-[:checked]:text-[#F8F2E7] border-[#d9c7a2] text-[#3b2a1a] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#C4922A]";

export function WallpaperPicker({
  suggested,
  all,
  name,
  years,
  hrefFor,
}: {
  suggested: WallpaperPhoto[];
  all: WallpaperPhoto[];
  name: string;
  years: string | null;
  /** Base download URL; the picker adds photo, device and style. */
  hrefFor: string;
}) {
  const [device, setDevice] = useState<WallpaperDevice>("iphone");
  const [style, setStyle] = useState<WallpaperStyle>("named");
  const [showAll, setShowAll] = useState(false);
  const list = showAll ? all : suggested;
  const join = hrefFor.includes("?") ? "&" : "?";
  const size = wallpaperDevices[device];

  return (
    <div>
      <div className="flex flex-wrap gap-x-6 gap-y-3">
        <fieldset className="m-0 border-0 p-0">
          <legend className="mb-2 text-sm font-semibold text-[#3b2a1a]">Phone</legend>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(wallpaperDevices) as WallpaperDevice[]).map((key) => (
              <label key={key} className={choiceClass}>
                <input type="radio" name="wallpaper-device" value={key} checked={device === key} onChange={() => setDevice(key)} className="sr-only" />
                {wallpaperDevices[key].label}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="m-0 border-0 p-0">
          <legend className="mb-2 text-sm font-semibold text-[#3b2a1a]">Style</legend>
          <div className="flex flex-wrap gap-2">
            <label className={choiceClass}>
              <input type="radio" name="wallpaper-style" value="named" checked={style === "named"} onChange={() => setStyle("named")} className="sr-only" />
              With name
            </label>
            <label className={choiceClass}>
              <input type="radio" name="wallpaper-style" value="plain" checked={style === "plain"} onChange={() => setStyle("plain")} className="sr-only" />
              Photo only
            </label>
          </div>
        </fieldset>
      </div>
      <p className="mt-3 text-sm text-[var(--gc-brown-soft)]">
        {size.width} × {size.height} PNG. Tap a photo to download it, then set it as your wallpaper from your phone&apos;s photos.
      </p>
      <ul className="mt-4 grid list-none grid-cols-3 gap-3 p-0 sm:grid-cols-6">
        {list.map((photo) => (
          <li key={photo.id}>
            <a
              href={hrefFor + join + new URLSearchParams({ photo: photo.id, device, style }).toString()}
              download
              className="group relative block aspect-[9/19.5] overflow-hidden rounded-2xl border-2 border-[#1F3D2E] bg-[#1F3D2E] no-underline shadow-sm"
              aria-label={"Download wallpaper" + (photo.caption ? ": " + photo.caption : "")}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- signed storage URL */}
              <img src={photo.thumb} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform group-hover:scale-[1.03]" />
              {style === "named" ? (
                <span className="absolute inset-x-0 bottom-0 flex flex-col items-center bg-gradient-to-t from-[#1F3D2E]/85 to-transparent px-1 pt-6 pb-[14%] text-center">
                  <span className="mb-1 h-px w-5 bg-[#E3BD6B]" />
                  <span className="text-[9px] font-semibold tracking-[0.18em] text-[#F8F2E7] uppercase">{name}</span>
                  {years ? <span className="text-[8px] tracking-[0.14em] text-[#E3BD6B]">{years}</span> : null}
                </span>
              ) : null}
            </a>
          </li>
        ))}
      </ul>
      {all.length > suggested.length ? (
        <button
          type="button"
          onClick={() => setShowAll((value) => !value)}
          className="mt-4 inline-flex min-h-11 items-center rounded-full border border-[#1F3D2E] px-4 text-sm font-semibold text-[#1F3D2E]"
        >
          {showAll ? "Show suggested photos" : "Choose from all " + all.length + " photos"}
        </button>
      ) : null}
    </div>
  );
}
