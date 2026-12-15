import { EditionSeal } from "@/components/digital/edition-seal";
import type { DigitalSource } from "@/lib/digital/source";
import { buildTimeline, formatEditionDate, yearsLine } from "@/lib/digital/stages";
import { registryConfig } from "@/lib/config";

/** The private web page of a Digital Edition: the same cover and timeline as the PDF, for reading on any screen. */
export function EditionWeb({ source, sample = false }: { source: DigitalSource; sample?: boolean }) {
  const timeline = buildTimeline(source, registryConfig.photoLibraryPerChronicle);
  const byId = new Map(source.photos.map((photo) => [photo.id, photo]));
  const cover = source.photos.find((photo) => photo.isCover) ?? source.photos[0] ?? null;
  const years = yearsLine(source);
  const memorial = source.status === "in_loving_memory";
  return (
    <article className="bg-[#F8F2E7]">
      <header className="bg-[#1F3D2E] px-4 pt-10 pb-12 text-center text-[#F8F2E7] sm:pt-14 sm:pb-16">
        {sample ? (
          <p className="mx-auto mb-6 max-w-md rounded-full border border-[#E3BD6B]/50 px-4 py-1.5 text-xs text-[#E3BD6B]">
            Sample edition. Barley is not a registered dog. Sample photos: Pexels.
          </p>
        ) : null}
        <div className="flex justify-center">
          <EditionSeal size={84} onDark />
        </div>
        <p className="mt-5 text-xs font-semibold tracking-[0.3em] text-[#E3BD6B] uppercase">The Digital Edition</p>
        {cover ? (
          <div className="mx-auto mt-6 w-full max-w-sm border-4 border-[#E3BD6B] bg-[#2F5A43]">
            {/* eslint-disable-next-line @next/next/no-img-element -- signed storage URL */}
            <img src={cover.url} alt={"Portrait of " + source.name} className="aspect-[12/11] w-full object-cover" />
          </div>
        ) : null}
        <h1 className="mt-6 text-5xl text-[#F8F2E7] sm:text-6xl">{source.name}</h1>
        {years ? <p className="mt-3 text-sm tracking-[0.3em] text-[#E3BD6B]">{years}</p> : null}
      </header>

      {source.dedication ? (
        <p className="mx-auto max-w-xl px-6 py-12 text-center font-serif text-xl leading-9 text-[#1F3D2E] italic sm:text-2xl">{source.dedication}</p>
      ) : null}

      <nav aria-label="Chapters" className="mx-auto max-w-3xl px-4 sm:px-8">
        <ol className="flex list-none flex-wrap justify-center gap-2 p-0">
          {timeline.chapters.map((chapter, index) => (
            <li key={chapter.id}>
              <a href={"#" + chapter.id} className="inline-flex min-h-11 items-center rounded-full border border-[#C4922A]/60 px-4 text-sm text-[#1F3D2E] no-underline">
                {index + 1}. {chapter.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mx-auto max-w-3xl px-4 pb-16 sm:px-8">
        {timeline.chapters.map((chapter, index) => (
          <section key={chapter.id} id={chapter.id} aria-labelledby={chapter.id + "-title"} className="scroll-mt-24 pt-14">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.28em] text-[#8E2C3F] uppercase">Chapter {index + 1}</p>
              <div className="mx-auto my-4 h-px w-16 bg-[#C4922A]" />
              <h2 id={chapter.id + "-title"} className="text-4xl text-[#1F3D2E]">
                {chapter.title}
              </h2>
              <p className="mt-2 font-serif text-lg text-[var(--gc-brown-soft)] italic">{chapter.line}</p>
            </div>
            <ol className="mt-8 list-none border-l border-[#C4922A]/50 p-0 pl-5 sm:pl-8">
              {chapter.entries.map((entry) => {
                const date = formatEditionDate(entry.date);
                if (entry.kind === "event") {
                  return (
                    <li key={entry.id} className="relative mb-8">
                      <span aria-hidden="true" className="absolute top-1.5 -left-[25px] size-2.5 rounded-full bg-[#8E2C3F] sm:-left-[37px]" />
                      {date ? <p className="text-xs font-semibold tracking-[0.12em] text-[#C4922A] uppercase">{date}</p> : null}
                      <h3 className="mt-1 text-2xl text-[#1F3D2E]">{entry.title}</h3>
                      {entry.body ? <p className="mt-1 leading-7 text-[var(--gc-brown-deep)]">{entry.body}</p> : null}
                    </li>
                  );
                }
                const photo = byId.get(entry.photoId);
                if (!photo) return null;
                return (
                  <li key={entry.id} className="relative mb-10">
                    <span aria-hidden="true" className="absolute top-1.5 -left-[24px] size-2 rotate-45 bg-[#C4922A] sm:-left-[36px]" />
                    <figure className="m-0">
                      {/* eslint-disable-next-line @next/next/no-img-element -- signed storage URL */}
                      <img
                        src={entry.feature ? photo.url : (photo.thumbUrl ?? photo.url)}
                        alt={entry.caption ?? ""}
                        loading="lazy"
                        width={photo.width ?? undefined}
                        height={photo.height ?? undefined}
                        className={"h-auto w-full bg-[#EFE4D2] shadow-sm " + (entry.feature ? "" : "max-w-md")}
                      />
                      <figcaption className="mt-3">
                        {entry.label ? <span className="block text-xs font-semibold tracking-[0.24em] text-[#8E2C3F] uppercase">{entry.label}</span> : null}
                        {date ? <span className="block text-xs tracking-[0.12em] text-[#C4922A] uppercase">{date}</span> : null}
                        {entry.caption ? <span className="mt-1 block font-serif text-lg leading-7 text-[var(--gc-brown-deep)] italic">{entry.caption}</span> : null}
                      </figcaption>
                    </figure>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>

      <footer className="bg-[#1F3D2E] px-4 py-12 text-center text-[#F8F2E7]">
        <div className="flex justify-center">
          <EditionSeal size={72} onDark />
        </div>
        <p className="mt-5 font-serif text-xl italic">{memorial ? "In loving memory of " + source.name + "." : "And the story goes on."}</p>
        <p className="mt-3 text-xs tracking-[0.24em] text-[#E3BD6B] uppercase">Made with Golden Chronicle</p>
      </footer>
    </article>
  );
}
