"use client";

import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  closestCenter,
  type DragEndEvent,
  type DragStartEvent,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { SortableContext, arrayMove, rectSortingStrategy, sortableKeyboardCoordinates, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PhotoThumb } from "@/components/photos/photo-thumb";
import { buttonClass, dangerButtonClass, inputClass, labelClass, quietButtonClass } from "@/components/ui";
import { formatIsoDate } from "@/lib/dates";
import { milestoneLabel, photoMilestones, type PhotoMilestone } from "@/lib/keepsake/milestones";
import { filmDuration } from "@/lib/keepsake/library";
import { filmVideoSrc } from "@/lib/film-poster";
import type { ChroniclePhoto, LibraryExtra, MilestoneOption } from "@/lib/keepsake/types";
import {
  deleteChroniclePhotos,
  deleteLibraryMedia,
  moveEarlierPhotosIntoLibrary,
  reorderChroniclePhotos,
  setChronicleCoverPhoto,
  setEarlierPhotoAsMain,
  updateChroniclePhotoDetails,
  updateLibraryMedia,
} from "@/server/photo-actions";

function byDate(photos: ChroniclePhoto[]) {
  return [...photos].sort((a, b) => {
    const aKey = a.takenOn ?? "9999-99-99";
    const bKey = b.takenOn ?? "9999-99-99";
    if (aKey !== bKey) return aKey.localeCompare(bKey);
    return a.id.localeCompare(b.id);
  });
}

function MainBadge() {
  return (
    <span className="absolute top-1 left-1 rounded-full bg-[#fcf7ee]/90 px-1.5 py-0.5 text-[0.6rem] font-semibold tracking-wide text-[var(--gc-accent)] uppercase">
      Main
    </span>
  );
}

function ExtraTile({ item, dimmed, wide = false, onOpen }: { item: LibraryExtra; dimmed: boolean; wide?: boolean; onOpen: (id: string) => void }) {
  const film = item.kind === "film";
  return (
    <button
      type="button"
      data-extra-id={item.id}
      onClick={() => onOpen(item.id)}
      disabled={dimmed}
      className={`relative block ${wide ? "aspect-video rounded-2xl" : "aspect-square rounded-xl"} w-full overflow-hidden bg-[#143047] ${dimmed ? "opacity-40" : ""}`}
      aria-label={item.caption || (film ? "Film" : "Photograph")}
    >
      {item.url && !film ? <Image src={item.url} alt="" fill unoptimized sizes="(max-width: 640px) 33vw, 16vw" className="pointer-events-none object-cover" /> : null}
      {film && item.posterUrl ? (
        // A poster image shows reliably on iPhone Safari, unlike a paused video.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={item.posterUrl} alt="" className="pointer-events-none absolute inset-0 size-full object-cover" />
      ) : null}
      {item.url && film && !item.posterUrl ? (
        <video src={`${item.url}#t=0.1`} preload="metadata" muted playsInline className="pointer-events-none absolute inset-0 size-full object-cover" />
      ) : null}
      {film ? (
        <>
          <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
            <span className="grid size-10 place-items-center rounded-full bg-[#fcf7ee]/90 pl-0.5 text-[var(--gc-accent)]">▶</span>
          </span>
          <span className="absolute bottom-1 left-1 rounded-full bg-[#143047]/80 px-1.5 py-0.5 text-[0.6rem] font-semibold tracking-wide text-[#fcf7ee] uppercase">
            Film{item.durationSeconds ? ` ${filmDuration(item.durationSeconds)}` : ""}
          </span>
        </>
      ) : null}
      {item.isMain ? <MainBadge /> : null}
    </button>
  );
}

function Tile({
  photo,
  selecting,
  selected,
  showMain,
  onOpen,
  onToggle,
}: {
  photo: ChroniclePhoto;
  showMain: boolean;
  selecting: boolean;
  selected: boolean;
  onOpen: (id: string) => void;
  onToggle: (id: string) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: photo.id,
    disabled: selecting,
  });
  return (
    <button
      ref={setNodeRef}
      type="button"
      data-photo-id={photo.id}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`relative block aspect-square w-full overflow-hidden rounded-xl bg-[#efe4d2] ${isDragging ? "z-10 opacity-70 ring-2 ring-[var(--gc-gold)]" : ""} ${selected ? "ring-2 ring-[var(--gc-accent)]" : ""}`}
      {...attributes}
      {...listeners}
      onClick={() => (selecting ? onToggle(photo.id) : onOpen(photo.id))}
      aria-pressed={selecting ? selected : undefined}
      aria-label={photo.caption || milestoneLabel(photo.milestone) || "Photograph"}
    >
      <PhotoThumb photo={photo} alt="" fill sizes="(max-width: 640px) 33vw, 16vw" className="pointer-events-none object-cover" />
      {photo.isCover && showMain ? <MainBadge /> : null}
      {selecting ? (
        <span className={`absolute top-1 right-1 grid size-5 place-items-center rounded-full border ${selected ? "border-[var(--gc-accent)] bg-[var(--gc-accent)] text-[#fcf7ee]" : "border-white bg-white/80"}`}>
          {selected ? "✓" : ""}
        </span>
      ) : null}
    </button>
  );
}

export function PhotoGrid({
  photos,
  chronicleId,
  sample = false,
  books = [],
  extras = [],
  milestones = [],
  onAddToBook,
}: {
  photos: ChroniclePhoto[];
  chronicleId: string;
  sample?: boolean;
  books?: { id: string; title: string }[];
  /** Films and earlier photographs, shown in the same grid after the library photographs. */
  extras?: LibraryExtra[];
  milestones?: MilestoneOption[];
  onAddToBook?: (photoIds: string[], bookId: string | null) => void;
}) {
  const router = useRouter();
  const [items, setItems] = useState(extras);
  const [extraId, setExtraId] = useState<string | null>(null);
  const [confirmExtraDelete, setConfirmExtraDelete] = useState(false);
  const [moving, setMoving] = useState(false);
  const activeExtra = items.find((item) => item.id === extraId) ?? null;
  const movableCount = items.filter((item) => item.movable).length;
  // Films get their own section above the photographs; earlier photographs stay in the photograph grid.
  const films = items.filter((item) => item.kind === "film");
  const earlierPhotos = items.filter((item) => item.kind !== "film");
  const mainExtra = items.some((item) => item.isMain);
  const [order, setOrder] = useState(photos);
  const [sheetId, setSheetId] = useState<string | null>(null);
  const [selecting, setSelecting] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [bookPicker, setBookPicker] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [pending, setPending] = useState(false);
  const shown = order;
  const active = shown.find((photo) => photo.id === sheetId) ?? null;
  const dragPhoto = shown.find((photo) => photo.id === draggingId) ?? null;

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 220, tolerance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  async function persist(next: ChroniclePhoto[]) {
    setOrder(next.map((photo, position) => ({ ...photo, position })));
    if (sample) {
      setNote("Sample order. Nothing was stored.");
      return;
    }
    const result = await reorderChroniclePhotos({ chronicleId, orderedIds: next.map((photo) => photo.id) });
    if (!result.ok) setNote(result.message);
  }

  function onDragEnd(event: DragEndEvent) {
    setDraggingId(null);
    const { active: drag, over } = event;
    if (!over || drag.id === over.id) return;
    const oldIndex = shown.findIndex((photo) => photo.id === drag.id);
    const newIndex = shown.findIndex((photo) => photo.id === over.id);
    if (oldIndex < 0 || newIndex < 0) return;
    void persist(arrayMove(shown, oldIndex, newIndex));
  }

  function onDragStart(event: DragStartEvent) {
    setDraggingId(String(event.active.id));
  }

  async function saveDetails(formData: FormData) {
    if (!active) return;
    const caption = String(formData.get("caption") ?? "");
    const takenOn = String(formData.get("taken_on") ?? "");
    const milestone = String(formData.get("milestone") ?? "");
    if (sample) {
      setOrder((current) =>
        current.map((photo) =>
          photo.id === active.id
            ? {
                ...photo,
                caption: caption.trim() || null,
                takenOn: takenOn || null,
                milestone: photoMilestones.some((item) => item.id === milestone) ? (milestone as PhotoMilestone) : null,
              }
            : photo,
        ),
      );
      setNote("Sample edit. Nothing was stored.");
      setSheetId(null);
      return;
    }
    setPending(true);
    const result = await updateChroniclePhotoDetails({
      chronicleId,
      photoId: active.id,
      caption,
      takenOn,
      milestone,
    });
    setPending(false);
    if (!result.ok) {
      setNote(result.message);
      return;
    }
    setOrder((current) =>
      current.map((photo) =>
        photo.id === active.id
          ? {
              ...photo,
              caption: caption.trim() || null,
              takenOn: takenOn || null,
              milestone: photoMilestones.some((item) => item.id === milestone) ? (milestone as PhotoMilestone) : null,
            }
          : photo,
      ),
    );
    setSheetId(null);
  }

  async function makeCover() {
    if (!active) return;
    if (sample) {
      setOrder((current) => current.map((photo) => ({ ...photo, isCover: photo.id === active.id })));
      setItems((current) => current.map((item) => ({ ...item, isMain: false })));
      setNote("Sample main photo set.");
      return;
    }
    const result = await setChronicleCoverPhoto({ chronicleId, photoId: active.id });
    if (!result.ok) {
      setNote(result.message);
      return;
    }
    setOrder((current) => current.map((photo) => ({ ...photo, isCover: photo.id === active.id })));
    setItems((current) => current.map((item) => ({ ...item, isMain: false })));
  }

  async function saveExtra(formData: FormData) {
    if (!activeExtra) return;
    const caption = String(formData.get("caption") ?? "").trim();
    const eventId = String(formData.get("event_id") ?? "");
    if (!sample) {
      setPending(true);
      const result = await updateLibraryMedia({ chronicleId, mediaId: activeExtra.id, caption, eventId });
      setPending(false);
      if (!result.ok) {
        setNote(result.message);
        return;
      }
    } else {
      setNote("Sample edit. Nothing was stored.");
    }
    setItems((current) => current.map((item) => (item.id === activeExtra.id ? { ...item, caption: caption || null, eventId: eventId || null } : item)));
    setExtraId(null);
  }

  async function makeExtraMain() {
    if (!activeExtra || activeExtra.kind !== "photo") return;
    if (!sample) {
      const result = await setEarlierPhotoAsMain({ chronicleId, mediaId: activeExtra.id });
      if (!result.ok) {
        setNote(result.message);
        return;
      }
    }
    setItems((current) => current.map((item) => ({ ...item, isMain: item.id === activeExtra.id })));
    setOrder((current) => current.map((photo) => ({ ...photo })));
  }

  async function removeExtra() {
    if (!activeExtra) return;
    if (!sample) {
      setPending(true);
      const result = await deleteLibraryMedia({ chronicleId, mediaId: activeExtra.id });
      setPending(false);
      if (!result.ok) {
        setNote(result.message);
        return;
      }
    }
    setItems((current) => current.filter((item) => item.id !== activeExtra.id));
    setExtraId(null);
    setConfirmExtraDelete(false);
  }

  async function moveEarlier() {
    setMoving(true);
    const result = await moveEarlierPhotosIntoLibrary({ chronicleId });
    setMoving(false);
    setNote(result.message);
    if (result.ok && result.moved > 0) router.refresh();
  }

  async function removeIds(ids: string[]) {
    if (sample) {
      setOrder((current) => {
        const next = current.filter((photo) => !ids.includes(photo.id));
        if (!next.some((photo) => photo.isCover) && next[0]) next[0] = { ...next[0], isCover: true };
        return next;
      });
      setSheetId(null);
      setSelecting(false);
      setSelected([]);
      setConfirmDelete(false);
      setNote("Sample photograph removed from this preview.");
      return;
    }
    setPending(true);
    const result = await deleteChroniclePhotos({ chronicleId, photoIds: ids });
    setPending(false);
    if (!result.ok) {
      setNote(result.message);
      return;
    }
    setOrder((current) => current.filter((photo) => !ids.includes(photo.id)));
    setSheetId(null);
    setSelecting(false);
    setSelected([]);
    setConfirmDelete(false);
  }

  const openExtra = (id: string) => {
    setConfirmExtraDelete(false);
    setExtraId(id);
  };

  return (
    <div className="grid min-w-0 gap-8">
      {films.length > 0 ? (
        <section id="films" aria-labelledby="films-heading" className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 id="films-heading" className="text-2xl">
              Films
            </h3>
            <span className="rounded-full border border-[var(--gc-line)] bg-white/70 px-2.5 py-0.5 text-xs font-semibold text-[var(--gc-brown-soft)]">
              {films.length}
            </span>
          </div>
          <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">Tap a film to play it, add a caption or remove it.</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {films.map((item) => (
              <li key={item.id}>
                <ExtraTile item={item} dimmed={false} wide onOpen={openExtra} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

    <div id="library" className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-2xl">Photographs</h3>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={quietButtonClass} onClick={() => void persist(byDate(shown))}>
            Sort by date
          </button>
          <button
            type="button"
            className={selecting ? buttonClass : quietButtonClass}
            onClick={() => {
              setSelecting((value) => !value);
              setSelected([]);
              setConfirmDelete(false);
            }}
          >
            {selecting ? "Cancel" : "Select"}
          </button>
        </div>
      </div>
      <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
        Tap a photo to add a caption or make it the main photo. Press and hold a photo to rearrange.
      </p>
      {movableCount > 0 && !sample ? (
        <div className="mt-3 rounded-2xl border border-[var(--gc-line)] bg-white/70 p-4">
          <p className="text-sm leading-6 text-[var(--gc-brown-deep)]">
            {movableCount === 1 ? "1 earlier photo is" : `${movableCount} earlier photos are`} still outside the book library. Move {movableCount === 1 ? "it" : "them"} in
            so {movableCount === 1 ? "it" : "they"} can go in a keepsake book. The original files stay safe.
          </p>
          <button type="button" className={`${quietButtonClass} mt-3`} disabled={moving} onClick={() => void moveEarlier()}>
            {moving ? "Moving…" : "Move earlier photos in"}
          </button>
        </div>
      ) : null}
      {shown.length === 0 && earlierPhotos.length === 0 ? (
        <p className="mt-4 text-sm leading-6 text-[var(--gc-brown-soft)]">No photographs yet.</p>
      ) : (
        <DndContext id="chronicle-photo-grid" sensors={sensors} collisionDetection={closestCenter} onDragStart={onDragStart} onDragEnd={onDragEnd} onDragCancel={() => setDraggingId(null)}>
          <SortableContext items={shown.map((photo) => photo.id)} strategy={rectSortingStrategy}>
            <ul className="mt-4 grid grid-cols-3 gap-1.5 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
              {shown.map((photo) => (
                <li key={photo.id}>
                  <Tile
                    photo={photo}
                    showMain={!mainExtra}
                    selecting={selecting}
                    selected={selected.includes(photo.id)}
                    onOpen={(id) => {
                      setConfirmDelete(false);
                      setSheetId(id);
                    }}
                    onToggle={(id) => setSelected((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))}
                  />
                </li>
              ))}
              {earlierPhotos.map((item) => (
                <li key={item.id}>
                  <ExtraTile item={item} dimmed={selecting} onOpen={openExtra} />
                </li>
              ))}
            </ul>
          </SortableContext>
          <DragOverlay>
            {dragPhoto ? (
              <div className="relative aspect-square w-28 overflow-hidden rounded-xl shadow-lg ring-2 ring-[var(--gc-gold)]">
                <PhotoThumb photo={dragPhoto} alt="" fill sizes="112px" className="object-cover" />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      )}

      {selecting ? (
        <div data-sticky-actions className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--gc-line)] bg-[#fcf7ee]/95 px-14 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold">{selected.length} selected</p>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={quietButtonClass} disabled={selected.length === 0} onClick={() => setBookPicker(true)}>
                Add to book
              </button>
              <button type="button" className={dangerButtonClass} disabled={selected.length === 0} onClick={() => setConfirmDelete(true)}>
                Delete
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {note ? (
        <p className="mt-3 text-sm text-[var(--gc-brown-soft)]" role="status">
          {note}
        </p>
      ) : null}

      {active ? (
        <div className="fixed inset-0 z-50 flex items-end bg-[#143047]/40" role="presentation" onClick={() => setSheetId(null)}>
          <div
            role="dialog"
            aria-label="Edit photograph"
            className="max-h-[85dvh] w-full overflow-y-auto rounded-t-3xl bg-[#fcf7ee] px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-[#e4d3b0]" />
            <div className="mx-auto grid max-w-lg gap-4">
              <div className="relative mx-auto aspect-square w-40 overflow-hidden rounded-2xl">
                <Image src={active.url} alt={active.caption ?? ""} fill unoptimized className="object-cover" />
              </div>
              {confirmDelete && sheetId ? (
                <div className="grid gap-3">
                  <p className="font-serif text-2xl">Remove this photograph?</p>
                  <div className="flex gap-2">
                    <button type="button" className={quietButtonClass} onClick={() => setConfirmDelete(false)}>
                      Cancel
                    </button>
                    <button type="button" className={dangerButtonClass} disabled={pending} onClick={() => void removeIds([active.id])}>
                      Remove
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  className="grid gap-3"
                  onSubmit={(event) => {
                    event.preventDefault();
                    void saveDetails(new FormData(event.currentTarget));
                  }}
                >
                  <label className={labelClass}>
                    Caption
                    <input className={inputClass} name="caption" maxLength={280} defaultValue={active.caption ?? ""} />
                  </label>
                  <label className={labelClass}>
                    Date taken
                    <input className={inputClass} type="date" name="taken_on" defaultValue={active.takenOn ?? ""} />
                  </label>
                  <label className={labelClass}>
                    Milestone
                    <select className={inputClass} name="milestone" defaultValue={active.milestone ?? ""}>
                      <option value="">None</option>
                      {photoMilestones.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  {active.takenOn ? (
                    <p className="text-sm text-[var(--gc-brown-soft)]">
                      <time dateTime={active.takenOn}>{formatIsoDate(active.takenOn)}</time>
                      {active.milestone ? ` · ${milestoneLabel(active.milestone)}` : ""}
                    </p>
                  ) : null}
                  <button type="submit" className={buttonClass} disabled={pending}>
                    Save
                  </button>
                  <div className="flex flex-wrap gap-2 pb-6 pl-12">
                    <button type="button" className={quietButtonClass} onClick={() => void makeCover()} disabled={active.isCover && !mainExtra}>
                      {active.isCover && !mainExtra ? "Main photo" : "Use as main photo"}
                    </button>
                    <button type="button" className={dangerButtonClass} onClick={() => setConfirmDelete(true)}>
                      Delete
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      ) : null}

      {activeExtra ? (
        <div className="fixed inset-0 z-50 flex items-end bg-[#143047]/40" role="presentation" onClick={() => setExtraId(null)}>
          <div
            role="dialog"
            aria-label={activeExtra.kind === "film" ? "Edit film" : "Edit photograph"}
            className="max-h-[85dvh] w-full overflow-y-auto rounded-t-3xl bg-[#fcf7ee] px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-[#e4d3b0]" />
            <div className="mx-auto grid max-w-lg gap-4">
              {activeExtra.kind === "film" ? (
                activeExtra.url ? (
                  <video controls playsInline preload="metadata" src={filmVideoSrc(activeExtra.url, activeExtra.posterUrl)} poster={activeExtra.posterUrl ?? undefined} className="w-full rounded-2xl bg-[#143047]" aria-label={activeExtra.caption ?? "Film"} />
                ) : (
                  <p className="grid aspect-video w-full place-items-center rounded-2xl bg-[#143047] text-sm text-[#fcf7ee]">Sample film</p>
                )
              ) : (
                <div className="relative mx-auto aspect-square w-40 overflow-hidden rounded-2xl">
                  <Image src={activeExtra.url} alt={activeExtra.caption ?? ""} fill unoptimized className="object-cover" />
                </div>
              )}
              {confirmExtraDelete ? (
                <div className="grid gap-3">
                  <p className="font-serif text-2xl">Remove this {activeExtra.kind === "film" ? "film" : "photograph"}?</p>
                  <div className="flex gap-2">
                    <button type="button" className={quietButtonClass} onClick={() => setConfirmExtraDelete(false)}>
                      Cancel
                    </button>
                    <button type="button" className={dangerButtonClass} disabled={pending} onClick={() => void removeExtra()}>
                      Remove
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  className="grid gap-3"
                  onSubmit={(event) => {
                    event.preventDefault();
                    void saveExtra(new FormData(event.currentTarget));
                  }}
                >
                  <label className={labelClass}>
                    Caption
                    <input className={inputClass} name="caption" maxLength={280} defaultValue={activeExtra.caption ?? ""} />
                  </label>
                  {milestones.length > 0 ? (
                    <label className={labelClass}>
                      Milestone
                      <select className={inputClass} name="event_id" defaultValue={activeExtra.eventId ?? ""}>
                        <option value="">None</option>
                        {milestones.map((event) => (
                          <option key={event.id} value={event.id}>
                            {event.title}
                          </option>
                        ))}
                      </select>
                    </label>
                  ) : null}
                  <button type="submit" className={buttonClass} disabled={pending}>
                    Save
                  </button>
                  <div className="flex flex-wrap gap-2 pb-6 pl-12">
                    {activeExtra.kind === "photo" ? (
                      <button type="button" className={quietButtonClass} onClick={() => void makeExtraMain()} disabled={activeExtra.isMain}>
                        {activeExtra.isMain ? "Main photo" : "Use as main photo"}
                      </button>
                    ) : null}
                    <button type="button" className={dangerButtonClass} onClick={() => setConfirmExtraDelete(true)}>
                      Delete
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      ) : null}

      {confirmDelete && selecting ? (
        <div className="fixed inset-0 z-50 flex items-end bg-[#143047]/40" onClick={() => setConfirmDelete(false)}>
          <div className="w-full rounded-t-3xl bg-[#fcf7ee] p-5" onClick={(event) => event.stopPropagation()} role="dialog" aria-label="Remove photographs">
            <p className="font-serif text-2xl">Remove {selected.length} {selected.length === 1 ? "photograph" : "photographs"}?</p>
            <div className="mt-4 flex gap-2">
              <button type="button" className={quietButtonClass} onClick={() => setConfirmDelete(false)}>
                Cancel
              </button>
              <button type="button" className={dangerButtonClass} disabled={pending} onClick={() => void removeIds(selected)}>
                Remove
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {bookPicker ? (
        <div className="fixed inset-0 z-50 flex items-end bg-[#143047]/40" onClick={() => setBookPicker(false)}>
          <div className="w-full rounded-t-3xl bg-[#fcf7ee] p-5" role="dialog" aria-label="Choose a book" onClick={(event) => event.stopPropagation()}>
            <p className="font-serif text-2xl">Add to a book</p>
            <ul className="mt-4 grid gap-2">
              {(books.length > 0 ? books : [{ id: "", title: "A new book" }]).map((book) => (
                <li key={book.id || "new"}>
                  <button
                    type="button"
                    className={`${quietButtonClass} w-full`}
                    onClick={() => {
                      onAddToBook?.(selected, book.id || null);
                      setBookPicker(false);
                      setSelecting(false);
                    }}
                  >
                    {book.title}
                  </button>
                </li>
              ))}
              {books.length > 0 ? (
                <li>
                  <button
                    type="button"
                    className={`${buttonClass} w-full`}
                    onClick={() => {
                      onAddToBook?.(selected, null);
                      setBookPicker(false);
                      setSelecting(false);
                    }}
                  >
                    New book
                  </button>
                </li>
              ) : null}
            </ul>
          </div>
        </div>
      ) : null}
    </div>
    </div>

  );
}
