"use client";

import Image from "next/image";
import { useState } from "react";
import { buttonClass, dangerButtonClass, inputClass, labelClass, quietButtonClass } from "@/components/ui";
import { registryConfig } from "@/lib/config";
import { milestoneLabel, photoMilestones } from "@/lib/keepsake/milestones";
import type { ChroniclePhoto } from "@/lib/keepsake/types";
import { formatIsoDate } from "@/lib/dates";
import {
  deleteChroniclePhoto,
  moveChroniclePhoto,
  setChronicleCover,
  updateChroniclePhoto,
} from "@/server/photo-actions";

function parseMilestone(value: string) {
  return photoMilestones.some((item) => item.id === value) ? value : "";
}

export function PhotoGrid({
  photos,
  chronicleId,
  sample = false,
}: {
  photos: ChroniclePhoto[];
  chronicleId?: string;
  sample?: boolean;
}) {
  const [localPhotos, setLocalPhotos] = useState(photos);
  const [selectedId, setSelectedId] = useState(photos[0]?.id ?? "");
  const [note, setNote] = useState("");
  const shown = sample ? localPhotos : photos;
  const selected = shown.find((photo) => photo.id === selectedId) ?? shown[0] ?? null;
  const selectedIndex = selected ? shown.findIndex((photo) => photo.id === selected.id) : -1;

  function sampleUpdate(formData: FormData) {
    const id = String(formData.get("photo_id") ?? "");
    const caption = String(formData.get("caption") ?? "").trim().replace(/\s+/g, " ");
    const takenOn = String(formData.get("taken_on") ?? "");
    const milestone = parseMilestone(String(formData.get("milestone") ?? ""));
    setLocalPhotos((current) =>
      current.map((photo) =>
        photo.id === id
          ? {
              ...photo,
              caption: caption || null,
              takenOn: takenOn || null,
              milestone: milestone ? (milestone as ChroniclePhoto["milestone"]) : null,
            }
          : photo,
      ),
    );
    setNote("Sample edit. Nothing was stored.");
  }

  function sampleRemove(formData: FormData) {
    const id = String(formData.get("photo_id") ?? "");
    setLocalPhotos((current) => {
      const next = current.filter((photo) => photo.id !== id);
      if (!next.some((photo) => photo.isCover) && next[0]) next[0] = { ...next[0], isCover: true };
      return next.map((photo, index) => ({ ...photo, position: index }));
    });
    setNote("Sample photograph removed from this preview.");
  }

  function sampleCover(formData: FormData) {
    const id = String(formData.get("photo_id") ?? "");
    setLocalPhotos((current) => current.map((photo) => ({ ...photo, isCover: photo.id === id })));
    setNote("Sample cover set.");
  }

  function sampleMove(formData: FormData) {
    const id = String(formData.get("photo_id") ?? "");
    const direction = String(formData.get("direction") ?? "");
    setLocalPhotos((current) => {
      const next = current.slice();
      const index = next.findIndex((photo) => photo.id === id);
      const swapWith = direction === "earlier" ? index - 1 : index + 1;
      if (index < 0 || swapWith < 0 || swapWith >= next.length) return current;
      const currentPhoto = next[index];
      const neighbor = next[swapWith];
      if (!currentPhoto || !neighbor) return current;
      next[index] = neighbor;
      next[swapWith] = currentPhoto;
      return next.map((photo, position) => ({ ...photo, position }));
    });
    setNote("Sample order updated.");
  }

  return (
    <div id="library">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h3 className="text-2xl">Library</h3>
        <p className="text-sm text-[var(--gc-brown-soft)]">
          {shown.length} of {registryConfig.photoLibraryPerChronicle}
          {sample ? " · sample" : ""}
        </p>
      </div>
      {shown.length === 0 ? (
        <p className="mt-4 text-sm leading-6 text-[var(--gc-brown-soft)]">No photographs yet.</p>
      ) : (
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {shown.map((photo) => {
            const active = photo.id === selected?.id;
            const label = photo.caption || milestoneLabel(photo.milestone) || "Photograph";
            return (
              <li key={photo.id}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedId(photo.id)}
                  className={`block w-full overflow-hidden rounded-2xl border text-left ${active ? "border-[var(--gc-accent)]" : "border-[var(--gc-line)]"}`}
                >
                  <Image
                    src={photo.url}
                    alt=""
                    width={photo.width ?? 800}
                    height={photo.height ?? 600}
                    unoptimized
                    className="aspect-square w-full object-cover"
                  />
                  <span className="flex items-center justify-between gap-2 px-2 py-2 text-xs">
                    <span className="truncate">{label}</span>
                    {photo.isCover ? <span className="font-semibold tracking-wide text-[var(--gc-accent)] uppercase">Cover</span> : null}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {selected && chronicleId ? (
        <div className="mt-5 rounded-3xl border border-[var(--gc-line)] bg-white/80 p-4">
          <div className="grid gap-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
            <Image
              src={selected.url}
              alt={selected.caption ?? ""}
              width={selected.width ?? 800}
              height={selected.height ?? 600}
              unoptimized
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
            <form action={sample ? sampleUpdate : updateChroniclePhoto} className="grid gap-3">
              <input type="hidden" name="chronicle_id" value={chronicleId} />
              <input type="hidden" name="photo_id" value={selected.id} />
              <label className={labelClass}>
                Caption
                <input
                  key={`${selected.id}-caption`}
                  className={inputClass}
                  name="caption"
                  maxLength={registryConfig.maxCaptionChars}
                  defaultValue={selected.caption ?? ""}
                />
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className={labelClass}>
                  Date taken
                  <input key={`${selected.id}-date`} className={inputClass} type="date" name="taken_on" defaultValue={selected.takenOn ?? ""} />
                </label>
                <label className={labelClass}>
                  Milestone
                  <select key={`${selected.id}-milestone`} className={inputClass} name="milestone" defaultValue={selected.milestone ?? ""}>
                    <option value="">None</option>
                    {photoMilestones.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              {selected.takenOn ? (
                <p className="text-sm text-[var(--gc-brown-soft)]">
                  <time dateTime={selected.takenOn}>{formatIsoDate(selected.takenOn)}</time>
                  {selected.milestone ? ` · ${milestoneLabel(selected.milestone)}` : ""}
                </p>
              ) : null}
              <button type="submit" className={buttonClass}>
                Save photograph
              </button>
            </form>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <form action={sample ? sampleMove : moveChroniclePhoto}>
              <input type="hidden" name="chronicle_id" value={chronicleId} />
              <input type="hidden" name="photo_id" value={selected.id} />
              <input type="hidden" name="direction" value="earlier" />
              <button type="submit" className={quietButtonClass} disabled={selectedIndex <= 0}>
                Move earlier
              </button>
            </form>
            <form action={sample ? sampleMove : moveChroniclePhoto}>
              <input type="hidden" name="chronicle_id" value={chronicleId} />
              <input type="hidden" name="photo_id" value={selected.id} />
              <input type="hidden" name="direction" value="later" />
              <button type="submit" className={quietButtonClass} disabled={selectedIndex < 0 || selectedIndex >= shown.length - 1}>
                Move later
              </button>
            </form>
            <form action={sample ? sampleCover : setChronicleCover}>
              <input type="hidden" name="chronicle_id" value={chronicleId} />
              <input type="hidden" name="photo_id" value={selected.id} />
              <button type="submit" className={quietButtonClass} disabled={selected.isCover}>
                {selected.isCover ? "Cover photograph" : "Use as cover"}
              </button>
            </form>
            <form action={sample ? sampleRemove : deleteChroniclePhoto}>
              <input type="hidden" name="chronicle_id" value={chronicleId} />
              <input type="hidden" name="photo_id" value={selected.id} />
              <button type="submit" className={dangerButtonClass}>
                Remove photograph
              </button>
            </form>
          </div>
        </div>
      ) : null}
      {note ? (
        <p className="mt-3 text-sm text-[var(--gc-brown-soft)]" role="status">
          {note}
        </p>
      ) : null}
    </div>
  );
}
