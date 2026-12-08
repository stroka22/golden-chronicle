import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ChronicleFields } from "@/components/chronicle-fields";
import { CopyLink } from "@/components/copy-link";
import { MediaUploader } from "@/components/media-uploader";
import { PhotoDesk } from "@/components/photos/photo-desk";
import { QuotaMeter } from "@/components/quota-meter";
import { Notice, buttonClass, dangerButtonClass, inputClass, labelClass, quietButtonClass } from "@/components/ui";
import { registryConfig } from "@/lib/config";
import { formatIsoDate } from "@/lib/dates";
import { getSession, loadKeepsakeBooks, loadOwnedChronicle, toViewModel } from "@/lib/data";
import { requestOrigin } from "@/lib/http";
import {
  addEvent,
  addHealth,
  addSection,
  deleteChronicle,
  deleteEvent,
  deleteHealth,
  deleteMedia,
  deleteSection,
  moveSection,
  rotateShareToken,
  setPortrait,
  updateChronicle,
  updateEvent,
  updateMedia,
  updateSection,
} from "@/server/actions";

export const metadata: Metadata = { title: "Edit Chronicle", robots: { index: false, follow: false } };

export default async function EditChroniclePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const session = await getSession();
  if (!session.supabase || !session.userId) redirect("/login");
  const owned = await loadOwnedChronicle(session.supabase, id);
  if (!owned || owned.chronicle.owner_id !== session.userId) notFound();
  if (!owned.shareToken) notFound();

  const view = await toViewModel(session.supabase, owned.chronicle, owned.sections, owned.events, owned.media);
  const keepsakes = await loadKeepsakeBooks(session.supabase, owned.chronicle.id);
  const photos = owned.media.filter((item) => item.kind === "photo").length;
  const videos = owned.media.filter((item) => item.kind === "video").length;
  const origin = await requestOrigin();
  const shareUrl = `${origin}/registry/${owned.chronicle.slug}?token=${owned.shareToken}`;
  const galleryById = new Map(view.gallery.map((item) => [item.id, item]));

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
      <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">Editing</p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-4xl">{owned.chronicle.name}</h1>
        <div className="flex flex-wrap gap-2">
          <Link href={`/registry/${owned.chronicle.slug}`} className={`${quietButtonClass} no-underline`}>
            Open the page
          </Link>
          <Link href={`/dashboard/chronicles/${owned.chronicle.id}/book`} className={`${buttonClass} no-underline`}>
            Keepsake book
          </Link>
        </div>
      </div>
      <div className="mt-6">
        <Notice notice={query.notice} />
      </div>

      <section className="mt-10" aria-labelledby="facts-heading">
        <h2 id="facts-heading" className="text-3xl">
          Title page
        </h2>
        <form action={updateChronicle} className="mt-6 grid gap-6">
          <input type="hidden" name="chronicle_id" value={owned.chronicle.id} />
          <ChronicleFields
            includeSlug
            values={{
              name: owned.chronicle.name,
              slug: owned.chronicle.slug,
              status: owned.chronicle.status,
              dateKind: owned.chronicle.date_kind,
              birthDate: owned.chronicle.birth_date ?? "",
              passingDate: owned.chronicle.passing_date ?? "",
              location: owned.chronicle.location ?? "",
              dedication: owned.chronicle.dedication ?? "",
              privacy: owned.chronicle.privacy,
            }}
          />
          <button type="submit" className={buttonClass}>
            Save the title page
          </button>
        </form>
        <div className="mt-6 rounded-2xl border border-[var(--gc-line)] bg-white/70 p-4">
          <h3 className="text-xl">Secret link</h3>
          <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
            {owned.chronicle.privacy === "link"
              ? "This link opens the Chronicle. It is not listed in the registry."
              : "The link works only while privacy is set to Secret link. Save that setting before you share it."}
          </p>
          <CopyLink url={shareUrl} />
          <form action={rotateShareToken} className="mt-3">
            <input type="hidden" name="chronicle_id" value={owned.chronicle.id} />
            <button type="submit" className={quietButtonClass}>
              Retire this link
            </button>
          </form>
        </div>
      </section>

      <section id="chapters" className="mt-14">
        <h2 className="text-3xl">Chapters</h2>
        <p className="mt-2 text-sm text-[var(--gc-brown-soft)]">
          {owned.sections.length} of {registryConfig.maxSections}. These are the edited narrative.
        </p>
        <div className="mt-6 grid gap-4">
          {owned.sections.map((section, index) => (
            <details key={section.id} className="rounded-2xl border border-[var(--gc-line)] bg-white/75 p-4" open={index === 0}>
              <summary className="cursor-pointer font-serif text-2xl">{section.title}</summary>
              <form action={updateSection} className="mt-4 grid gap-3">
                <input type="hidden" name="chronicle_id" value={owned.chronicle.id} />
                <input type="hidden" name="section_id" value={section.id} />
                <label className={labelClass}>
                  Title
                  <input className={inputClass} name="title" required maxLength={registryConfig.maxTitleChars} defaultValue={section.title} />
                </label>
                <label className={labelClass}>
                  Passage
                  <textarea className={`${inputClass} min-h-40`} name="body" required maxLength={registryConfig.maxSectionChars} defaultValue={section.body} />
                </label>
                <button type="submit" className={buttonClass}>
                  Save chapter
                </button>
              </form>
              <div className="mt-3 flex flex-wrap gap-2">
                <form action={moveSection}>
                  <input type="hidden" name="chronicle_id" value={owned.chronicle.id} />
                  <input type="hidden" name="section_id" value={section.id} />
                  <input type="hidden" name="direction" value="up" />
                  <button type="submit" className={quietButtonClass} disabled={index === 0}>
                    Move up
                  </button>
                </form>
                <form action={moveSection}>
                  <input type="hidden" name="chronicle_id" value={owned.chronicle.id} />
                  <input type="hidden" name="section_id" value={section.id} />
                  <input type="hidden" name="direction" value="down" />
                  <button type="submit" className={quietButtonClass} disabled={index === owned.sections.length - 1}>
                    Move down
                  </button>
                </form>
                <form action={deleteSection}>
                  <input type="hidden" name="chronicle_id" value={owned.chronicle.id} />
                  <input type="hidden" name="section_id" value={section.id} />
                  <button type="submit" className={dangerButtonClass}>
                    Remove chapter
                  </button>
                </form>
              </div>
            </details>
          ))}
        </div>
        <form action={addSection} className="mt-6 grid gap-3 rounded-2xl border border-dashed border-[var(--gc-line)] p-4">
          <h3 className="text-xl">Add a chapter</h3>
          <input type="hidden" name="chronicle_id" value={owned.chronicle.id} />
          <label className={labelClass}>
            Title
            <input className={inputClass} name="title" required maxLength={registryConfig.maxTitleChars} />
          </label>
          <label className={labelClass}>
            Passage
            <textarea className={`${inputClass} min-h-36`} name="body" required maxLength={registryConfig.maxSectionChars} />
          </label>
          <button type="submit" className={buttonClass}>
            Add chapter
          </button>
        </form>
      </section>

      <section id="milestones" className="mt-14">
        <h2 className="text-3xl">Life</h2>
        <p className="mt-2 text-sm text-[var(--gc-brown-soft)]">
          {owned.events.length} of {registryConfig.maxEvents} dated milestones.
        </p>
        <div className="mt-6 grid gap-4">
          {owned.events.map((event) => (
            <div key={event.id} className="grid gap-3 rounded-2xl border border-[var(--gc-line)] bg-white/75 p-4">
              <form action={updateEvent} className="grid gap-3">
                <input type="hidden" name="chronicle_id" value={owned.chronicle.id} />
                <input type="hidden" name="event_id" value={event.id} />
                <label className={labelClass}>
                  Date
                  <input className={inputClass} type="date" name="record_date" required defaultValue={event.event_date} />
                </label>
                <label className={labelClass}>
                  Title
                  <input className={inputClass} name="title" required maxLength={registryConfig.maxTitleChars} defaultValue={event.title} />
                </label>
                <label className={labelClass}>
                  Note
                  <textarea className={`${inputClass} min-h-24`} name="body" maxLength={registryConfig.maxEventChars} defaultValue={event.body ?? ""} />
                </label>
                <button type="submit" className={buttonClass}>
                  Save milestone
                </button>
              </form>
              <form action={deleteEvent}>
                <input type="hidden" name="chronicle_id" value={owned.chronicle.id} />
                <input type="hidden" name="event_id" value={event.id} />
                <button type="submit" className={dangerButtonClass}>
                  Remove milestone
                </button>
              </form>
            </div>
          ))}
        </div>
        <form action={addEvent} className="mt-6 grid gap-3 rounded-2xl border border-dashed border-[var(--gc-line)] p-4">
          <h3 className="text-xl">Add a milestone</h3>
          <input type="hidden" name="chronicle_id" value={owned.chronicle.id} />
          <label className={labelClass}>
            Date
            <input className={inputClass} type="date" name="record_date" required />
          </label>
          <label className={labelClass}>
            Title
            <input className={inputClass} name="title" required maxLength={registryConfig.maxTitleChars} />
          </label>
          <label className={labelClass}>
            Note
            <textarea className={`${inputClass} min-h-24`} name="body" maxLength={registryConfig.maxEventChars} />
          </label>
          <button type="submit" className={buttonClass}>
            Add milestone
          </button>
        </form>
      </section>

      <section id="photographs" className="mt-14">
        <h2 className="text-3xl">Photographs</h2>
        <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
          These make the timeline and the keepsake book. Captions, dates, and milestone tags stay with the photograph. Plates below remain with the written life.
        </p>
        {owned.photoProblem ? (
          <p className="mt-4 rounded-2xl border border-[var(--gc-line)] bg-white/70 px-4 py-3 text-sm leading-6">
            {owned.photoProblem === "missing"
              ? "The photograph library is waiting on the keepsake migration. Apply it in Supabase, then reload this page."
              : "The photographs could not be loaded."}
          </p>
        ) : (
          <div className="mt-6">
            <PhotoDesk
              chronicleId={owned.chronicle.id}
              ownerId={session.userId}
              privacy={owned.chronicle.privacy}
              shareToken={owned.shareToken}
              photos={owned.photos}
              photosLeft={registryConfig.photoLibraryPerChronicle - owned.photos.length}
              books={keepsakes.books.map((book) => ({ id: book.id, title: book.title }))}
            />
          </div>
        )}
      </section>

      <section id="plates" className="mt-14">
        <h2 className="text-3xl">Plates</h2>
        <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
          Photographs and short films. A film may be 60 seconds and 50 MB. The portrait is chosen from the photographs.
        </p>
        <div className="mt-4">
          <QuotaMeter photos={photos} videos={videos} />
        </div>
        <div className="mt-6">
          <MediaUploader
            chronicleId={owned.chronicle.id}
            ownerId={session.userId}
            privacy={owned.chronicle.privacy}
            shareToken={owned.shareToken}
            photosLeft={registryConfig.photosPerChronicle - photos}
            videosLeft={registryConfig.videosPerChronicle - videos}
            events={owned.events.map((event) => ({ id: event.id, title: `${formatIsoDate(event.event_date)} — ${event.title}` }))}
          />
        </div>
        <ul className="mt-6 grid gap-6">
          {owned.media.map((item) => {
            const plate = galleryById.get(item.id);
            const isPortrait = owned.chronicle.portrait_path === item.storage_path;
            return (
              <li key={item.id} className="rounded-2xl border border-[var(--gc-line)] bg-white/75 p-4">
                {plate?.kind === "photo" ? (
                  <Image src={plate.url} alt={item.caption ?? ""} width={960} height={640} unoptimized className="max-h-80 w-full rounded-xl object-cover" />
                ) : null}
                {plate?.kind === "video" ? (
                  <video controls playsInline preload="metadata" src={plate.url} className="w-full rounded-xl" aria-label={item.caption ?? "Film"} />
                ) : null}
                <form action={updateMedia} className="mt-4 grid gap-3">
                  <input type="hidden" name="chronicle_id" value={owned.chronicle.id} />
                  <input type="hidden" name="media_id" value={item.id} />
                  <label className={labelClass}>
                    Caption
                    <input className={inputClass} name="caption" maxLength={registryConfig.maxCaptionChars} defaultValue={item.caption ?? ""} />
                  </label>
                  <label className={labelClass}>
                    Milestone
                    <select className={inputClass} name="event_id" defaultValue={item.event_id ?? ""}>
                      <option value="">None</option>
                      {owned.events.map((event) => (
                        <option key={event.id} value={event.id}>
                          {formatIsoDate(event.event_date)} — {event.title}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button type="submit" className={buttonClass}>
                    Save plate
                  </button>
                </form>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.kind === "photo" ? (
                    <form action={setPortrait}>
                      <input type="hidden" name="chronicle_id" value={owned.chronicle.id} />
                      <input type="hidden" name="media_id" value={isPortrait ? "" : item.id} />
                      <button type="submit" className={quietButtonClass}>
                        {isPortrait ? "Clear portrait" : "Use as portrait"}
                      </button>
                    </form>
                  ) : null}
                  <form action={deleteMedia}>
                    <input type="hidden" name="chronicle_id" value={owned.chronicle.id} />
                    <input type="hidden" name="media_id" value={item.id} />
                    <button type="submit" className={dangerButtonClass}>
                      Remove plate
                    </button>
                  </form>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="health" className="mt-14 rounded-2xl border border-[var(--gc-accent)] bg-white/60 p-5">
        <h2 className="text-3xl">Health history</h2>
        <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
          These notes stay with you. They are never published, never included on a secret link, and never visible to anyone else.
        </p>
        <p className="mt-2 text-sm text-[var(--gc-brown-soft)]">
          {owned.health.length} of {registryConfig.maxHealthRecords}.
        </p>
        <ul className="mt-4 grid gap-3">
          {owned.health.map((record) => (
            <li key={record.id} className="rounded-xl border border-[var(--gc-line)] bg-white p-4">
              <p className="text-sm font-semibold text-[var(--gc-brown-soft)]">
                <time dateTime={record.record_date}>{formatIsoDate(record.record_date)}</time>
              </p>
              <h3 className="mt-1 text-xl">{record.title}</h3>
              {record.notes ? <p className="chronicle-prose mt-2 text-base">{record.notes}</p> : null}
              <form action={deleteHealth} className="mt-3">
                <input type="hidden" name="chronicle_id" value={owned.chronicle.id} />
                <input type="hidden" name="record_id" value={record.id} />
                <button type="submit" className={dangerButtonClass}>
                  Remove note
                </button>
              </form>
            </li>
          ))}
        </ul>
        <form action={addHealth} className="mt-4 grid gap-3">
          <h3 className="text-xl">Add a private note</h3>
          <input type="hidden" name="chronicle_id" value={owned.chronicle.id} />
          <label className={labelClass}>
            Date
            <input className={inputClass} type="date" name="record_date" required />
          </label>
          <label className={labelClass}>
            Title
            <input className={inputClass} name="title" required maxLength={registryConfig.maxTitleChars} />
          </label>
          <label className={labelClass}>
            Notes
            <textarea className={`${inputClass} min-h-28`} name="body" maxLength={registryConfig.maxHealthChars} />
          </label>
          <button type="submit" className={buttonClass}>
            Save health note
          </button>
        </form>
      </section>

      <section className="mt-14 border-t border-[var(--gc-line)] pt-8">
        <h2 className="text-2xl">Remove this Chronicle</h2>
        <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
          This deletes the page, the narrative, the plates, and the private health notes.
        </p>
        <form action={deleteChronicle} className="mt-4 grid gap-3">
          <input type="hidden" name="chronicle_id" value={owned.chronicle.id} />
          <label className="flex min-h-11 items-center gap-2 text-sm">
            <input type="checkbox" name="confirm" value="yes" required />
            I understand this permanently removes the Chronicle.
          </label>
          <button type="submit" className={dangerButtonClass}>
            Remove Chronicle
          </button>
        </form>
      </section>
    </article>
  );
}
