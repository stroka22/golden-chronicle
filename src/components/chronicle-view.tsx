import Image from "next/image";
import { MeetProfile, TheirDays } from "@/components/chronicle-personality";
import { FilmPlayer } from "@/components/film-player";
import { PhotoTimeline } from "@/components/photos/photo-timeline";
import { formatIsoDate, yearsBetween } from "@/lib/dates";
import { filmVideoSrc } from "@/lib/film-poster";
import type { ChronicleViewModel } from "@/lib/view-model";

function lifeNote(model: ChronicleViewModel) {
  if (model.dateKind !== "birth" || !model.birthDate) return null;
  if (model.status !== "living") return null;
  const years = yearsBetween(model.birthDate, new Date());
  if (years === 0) return "In their first year";
  if (years === 1) return "1 year old";
  if (years != null) return `${years} years old`;
  return null;
}

export function ChronicleView({
  model,
  preview,
}: {
  model: ChronicleViewModel;
  preview?: "private" | "link" | null;
}) {
  const note = lifeNote(model);
  // Films get their own section above Photographs; earlier photographs from the older Plates stay below it.
  const films = model.gallery.filter((item) => item.kind === "video");
  const legacyPhotos = model.gallery.filter((item) => item.kind !== "video");

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-8 sm:py-16">
      {model.specimen ? (
        <p className="mb-8 rounded-2xl border border-[var(--gc-line)] bg-white/70 px-4 py-3 text-sm leading-6 text-[var(--gc-brown-soft)]">
          Specimen page for the press. Barley is not a registered dog. Sample photos: Pexels.
        </p>
      ) : null}
      {preview ? (
        <p className="mb-8 rounded-2xl border border-[var(--gc-line)] bg-white/70 px-4 py-3 text-sm leading-6 text-[var(--gc-brown-soft)]">
          {preview === "private"
            ? "Private preview. Visitors cannot open this page."
            : "Link preview. Only someone with the secret link can open this page."}
        </p>
      ) : null}

      <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">
        The Golden Registry
      </p>
      <div className="mt-8">
        <figure className="flex flex-col items-center text-center">
          {model.portraitUrl ? (
            <Image
              src={model.portraitUrl}
              alt=""
              width={320}
              height={320}
              unoptimized
              className="size-56 rounded-full border-4 border-[var(--gc-gold)] object-cover shadow-[0_12px_40px_rgba(20,48,71,0.12)] sm:size-64"
            />
          ) : (
            <div
              aria-hidden="true"
              className="grid size-56 place-items-center rounded-full border-4 border-[var(--gc-gold)] bg-[var(--gc-surface)] font-serif text-6xl text-[var(--gc-accent)] sm:size-64"
            >
              {model.name.trim().charAt(0).toUpperCase() || "G"}
            </div>
          )}
          <figcaption className="mt-8">
            <p className="text-xs font-semibold tracking-[0.22em] text-[var(--gc-accent)] uppercase">
              A Golden Chronicle
            </p>
            <h1 className="mt-3 text-5xl text-[var(--gc-brown-deep)] sm:text-6xl">{model.name}</h1>
          </figcaption>
        </figure>

        <div className="mx-auto mt-6 h-px w-24 bg-[var(--gc-gold)]" />

        <div className="mt-6 space-y-2 text-center text-lg text-[var(--gc-brown-soft)]">
          {model.birthDate ? (
            <p>
              {model.dateKind === "adoption" ? "Adopted" : "Born"}{" "}
              <time dateTime={model.birthDate}>{formatIsoDate(model.birthDate)}</time>
            </p>
          ) : null}
          {note ? <p>{note}</p> : null}
          {model.location ? <p>{model.location}</p> : null}
        </div>
        {model.dedication ? (
          <blockquote className="mx-auto mt-8 max-w-xl text-center font-serif text-xl leading-8 text-[var(--gc-brown-deep)] italic">
            {model.dedication}
          </blockquote>
        ) : null}
      </div>

      {model.profile ? <MeetProfile name={model.name} profile={model.profile} /> : null}

      {model.sections.length > 0 ? (
        <section className="mt-16" aria-labelledby="narrative-heading">
          <h2 id="narrative-heading" className="text-3xl">
            The Chronicle
          </h2>
          <div className="mt-8 space-y-12">
            {model.sections.map((section) => (
              <section key={section.id}>
                <h3 className="text-2xl">{section.title}</h3>
                <p className="chronicle-prose mt-4 text-[var(--gc-brown-deep)]">{section.body}</p>
              </section>
            ))}
          </div>
        </section>
      ) : null}

      {model.profile ? <TheirDays name={model.name} profile={model.profile} /> : null}

      {films.length > 0 ? (
        <section className="mt-16" aria-labelledby="films-heading">
          <h2 id="films-heading" className="text-3xl">
            Films
          </h2>
          <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
            {films.length === 1 ? "A short film" : `${films.length} short films`} from {model.name}&apos;s Chronicle.
          </p>
          <ul className="mt-8 grid gap-8 sm:grid-cols-2">
            {films.map((item) => (
              <li key={item.id}>
                <figure>
                  <FilmPlayer url={item.url} posterUrl={item.posterUrl} label={item.caption ?? "Film"} />
                  {item.caption ? (
                    <figcaption className="mt-3 text-sm leading-6 text-[var(--gc-brown-soft)]">{item.caption}</figcaption>
                  ) : null}
                </figure>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <PhotoTimeline name={model.name} photos={model.photos} />

      {model.events.length > 0 ? (
        <section className="mt-16" aria-labelledby="life-heading">
          <h2 id="life-heading" className="text-3xl">
            Life
          </h2>
          <ol className="mt-8 border-l border-[var(--gc-gold)]">
            {model.events.map((event) => (
              <li key={event.id} className="relative pb-10 pl-6">
                <span aria-hidden="true" className="absolute top-2 -left-[5px] size-2.5 rounded-full bg-[var(--gc-gold)]" />
                <p className="text-sm font-semibold tracking-wide text-[var(--gc-brown-soft)] uppercase">
                  <time dateTime={event.eventDate}>{formatIsoDate(event.eventDate)}</time>
                </p>
                <h3 className="mt-1 text-2xl">{event.title}</h3>
                {event.body ? <p className="chronicle-prose mt-3 text-base">{event.body}</p> : null}
                {event.media.length > 0 ? (
                  <ul className="mt-4 grid gap-3">
                    {event.media.map((item) => (
                      <li key={item.id}>
                        {item.kind === "photo" ? (
                          <Image
                            src={item.url}
                            alt={item.caption ?? ""}
                            width={960}
                            height={640}
                            unoptimized
                            className="w-full rounded-xl object-cover"
                          />
                        ) : (
                          <video
                            controls
                            playsInline
                            preload="metadata"
                            src={filmVideoSrc(item.url, item.posterUrl)}
                            poster={item.posterUrl ?? undefined}
                            className="w-full rounded-xl bg-[var(--gc-accent)]"
                            aria-label={item.caption ?? event.title}
                          />
                        )}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {legacyPhotos.length > 0 ? (
        <section className="mt-16" aria-labelledby="plates-heading">
          <h2 id="plates-heading" className="text-3xl">
            {model.photos.length > 0 ? "Earlier photographs" : "Photographs"}
          </h2>
          <ul className="mt-8 grid gap-8 sm:grid-cols-2">
            {legacyPhotos.map((item) => (
              <li key={item.id}>
                <figure>
                  <Image
                    src={item.url}
                    alt={item.caption ?? ""}
                    width={900}
                    height={700}
                    unoptimized
                    className="aspect-[4/3] w-full rounded-2xl object-cover"
                  />
                  {item.caption ? (
                    <figcaption className="mt-3 text-sm leading-6 text-[var(--gc-brown-soft)]">{item.caption}</figcaption>
                  ) : null}
                </figure>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <footer className="mt-20 border-t border-[var(--gc-line)] pt-6 text-center text-sm leading-6 text-[var(--gc-brown-soft)]">
        <p>Published in the Golden Chronicle registry for Golden Retrievers.</p>
      </footer>
    </article>
  );
}
