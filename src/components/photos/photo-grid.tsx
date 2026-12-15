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
import { useState } from "react";
import { buttonClass, dangerButtonClass, inputClass, labelClass, quietButtonClass } from "@/components/ui";
import { formatIsoDate } from "@/lib/dates";
import { milestoneLabel, photoMilestones, type PhotoMilestone } from "@/lib/keepsake/milestones";
import type { ChroniclePhoto } from "@/lib/keepsake/types";
import {
  deleteChroniclePhotos,
  reorderChroniclePhotos,
  setChronicleCoverPhoto,
  updateChroniclePhotoDetails,
} from "@/server/photo-actions";

function byDate(photos: ChroniclePhoto[]) {
  return [...photos].sort((a, b) => {
    const aKey = a.takenOn ?? "9999-99-99";
    const bKey = b.takenOn ?? "9999-99-99";
    if (aKey !== bKey) return aKey.localeCompare(bKey);
    return a.id.localeCompare(b.id);
  });
}

function Tile({
  photo,
  selecting,
  selected,
  onOpen,
  onToggle,
}: {
  photo: ChroniclePhoto;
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
      <Image src={photo.url} alt="" fill unoptimized sizes="(max-width: 640px) 33vw, 16vw" className="pointer-events-none object-cover" />
      {photo.isCover ? (
        <span className="absolute top-1 left-1 rounded-full bg-[#fcf7ee]/90 px-1.5 py-0.5 text-[0.6rem] font-semibold tracking-wide text-[var(--gc-accent)] uppercase">
          Cover
        </span>
      ) : null}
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
  onAddToBook,
}: {
  photos: ChroniclePhoto[];
  chronicleId: string;
  sample?: boolean;
  books?: { id: string; title: string }[];
  onAddToBook?: (photoIds: string[], bookId: string | null) => void;
}) {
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
      setNote("Sample cover set.");
      return;
    }
    const result = await setChronicleCoverPhoto({ chronicleId, photoId: active.id });
    if (!result.ok) {
      setNote(result.message);
      return;
    }
    setOrder((current) => current.map((photo) => ({ ...photo, isCover: photo.id === active.id })));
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

  return (
    <div id="library" className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-2xl">Library</h3>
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
        Tap a photo to add a caption. Press and hold to rearrange.
      </p>
      {shown.length === 0 ? (
        <p className="mt-4 text-sm leading-6 text-[var(--gc-brown-soft)]">No photographs yet.</p>
      ) : (
        <DndContext id="chronicle-photo-grid" sensors={sensors} collisionDetection={closestCenter} onDragStart={onDragStart} onDragEnd={onDragEnd} onDragCancel={() => setDraggingId(null)}>
          <SortableContext items={shown.map((photo) => photo.id)} strategy={rectSortingStrategy}>
            <ul className="mt-4 grid grid-cols-3 gap-1.5 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
              {shown.map((photo) => (
                <li key={photo.id}>
                  <Tile
                    photo={photo}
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
            </ul>
          </SortableContext>
          <DragOverlay>
            {dragPhoto ? (
              <div className="relative aspect-square w-28 overflow-hidden rounded-xl shadow-lg ring-2 ring-[var(--gc-gold)]">
                <Image src={dragPhoto.url} alt="" fill unoptimized className="object-cover" />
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
                    <button type="button" className={quietButtonClass} onClick={() => void makeCover()} disabled={active.isCover}>
                      {active.isCover ? "Cover photo" : "Set as cover"}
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
  );
}
