import Image from "next/image";
import { milestoneLabel } from "@/lib/keepsake/milestones";
import type { KeepsakeLayout, TrimSize } from "@/lib/keepsake/types";

export type PreviewPhoto = {
  id: string;
  url: string;
  caption: string | null;
  milestone: string | null;
};

export type PreviewSheet =
  | { kind: "title"; title: string; years: string; dedication: string }
  | { kind: "chapter"; kicker: string; title: string; line: string }
  | { kind: "closing"; title: string; line: string; note: string }
  | { kind: "photos"; layout: KeepsakeLayout; photos: PreviewPhoto[] }
  | { kind: "blank" };

function FrameImage({ photo, alt }: { photo: PreviewPhoto | undefined; alt: string }) {
  if (!photo?.url) {
    return <div className="grid h-full w-full place-items-center bg-[#efe4d2] text-xs tracking-wide text-[var(--gc-accent)] uppercase">Photograph</div>;
  }
  return (
    <Image
      src={photo.url}
      alt={alt}
      fill
      unoptimized
      sizes="(max-width: 768px) 90vw, 360px"
      className="object-cover"
    />
  );
}

export function BookPageView({
  sheet,
  trim,
  pageNumber,
}: {
  sheet: PreviewSheet;
  trim: TrimSize;
  pageNumber?: number;
}) {
  const ratio = trim === "letter" ? "8.5 / 11" : "1 / 1";
  return (
    <article className="relative h-full w-full min-w-0 overflow-hidden bg-[#f8f2e7] text-[#3b2a1a]" style={{ aspectRatio: ratio }}>
      {sheet.kind === "blank" ? (
        <div className="grid h-full place-items-center px-8 text-center">
          <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-gold)] uppercase">Endpaper</p>
        </div>
      ) : null}
      {sheet.kind === "chapter" ? (
        <div className="flex h-full flex-col items-center justify-center px-8 text-center">
          <p className="text-[0.65rem] font-semibold tracking-[0.28em] text-[var(--gc-gold)] uppercase">{sheet.kicker}</p>
          <div className="my-4 h-px w-12 bg-[var(--gc-gold)]" />
          <h3 className="text-3xl leading-tight text-[var(--gc-accent)]">{sheet.title}</h3>
          <p className="mt-4 max-w-full font-serif text-sm leading-6 italic">{sheet.line}</p>
        </div>
      ) : null}
      {sheet.kind === "closing" ? (
        <div className="flex h-full flex-col items-center justify-center px-8 text-center">
          <div className="mb-4 h-px w-12 bg-[var(--gc-gold)]" />
          <h3 className="text-3xl leading-tight text-[var(--gc-accent)]">{sheet.title}</h3>
          <p className="mt-4 max-w-full font-serif text-sm leading-6 italic">{sheet.line}</p>
          <p className="absolute right-4 bottom-4 left-4 text-[0.65rem] leading-5 tracking-wide text-[var(--gc-brown-soft)]">{sheet.note}</p>
        </div>
      ) : null}
      {sheet.kind === "title" ? (
        <div className="flex h-full flex-col items-center justify-center px-8 py-10 text-center">
          <p className="text-[0.65rem] font-semibold tracking-[0.32em] text-[var(--gc-gold)] uppercase">Golden Chronicle</p>
          <div className="my-4 h-px w-16 bg-[var(--gc-gold)]" />
          <h3 className="text-3xl leading-tight text-[var(--gc-accent)] sm:text-4xl">{sheet.title}</h3>
          {sheet.years ? <p className="mt-3 text-sm tracking-[0.14em]">{sheet.years}</p> : null}
          {sheet.dedication ? <p className="mt-5 max-w-full px-2 font-serif text-sm leading-6 italic">{sheet.dedication}</p> : null}
          <p className="absolute right-0 bottom-4 left-0 text-[0.65rem] tracking-[0.18em] text-[var(--gc-gold)] uppercase">
            A free digital keepsake
          </p>
        </div>
      ) : null}
      {sheet.kind === "photos" && sheet.layout === "full_bleed" ? (
        <div className="absolute inset-0">
          <FrameImage photo={sheet.photos[0]} alt={sheet.photos[0]?.caption || "Photograph"} />
          {sheet.photos[0]?.caption || sheet.photos[0]?.milestone ? (
            <div className="absolute inset-x-0 bottom-0 bg-[#143047]/55 px-4 py-4 text-[#f8f2e7]">
              {sheet.photos[0]?.milestone ? (
                <p className="text-[0.65rem] font-semibold tracking-[0.22em] text-[#f0c977] uppercase">
                  {milestoneLabel(sheet.photos[0].milestone)}
                </p>
              ) : null}
              {sheet.photos[0]?.caption ? <p className="mt-1 font-serif text-sm leading-5 italic">{sheet.photos[0].caption}</p> : null}
            </div>
          ) : null}
        </div>
      ) : null}
      {sheet.kind === "photos" && sheet.layout === "two_up" ? (
        <div className="grid h-full grid-cols-2 gap-2 p-[8%]">
          {sheet.photos.slice(0, 2).map((photo) => (
            <div key={photo.id} className="relative overflow-hidden bg-[#efe4d2]">
              <FrameImage photo={photo} alt={photo.caption || "Photograph"} />
            </div>
          ))}
          {pageNumber ? (
            <p className="absolute right-0 bottom-2 left-0 text-center text-[0.65rem] tracking-[0.16em] text-[var(--gc-gold)]">{pageNumber}</p>
          ) : null}
        </div>
      ) : null}
      {sheet.kind === "photos" && sheet.layout === "photo_caption" ? (
        <div className="flex h-full flex-col p-[8%]">
          <div className="relative min-h-0 flex-[1.7] overflow-hidden bg-[#efe4d2]">
            <FrameImage photo={sheet.photos[0]} alt={sheet.photos[0]?.caption || "Photograph"} />
          </div>
          <div className="flex-[0.8] pt-3">
            {sheet.photos[0]?.milestone ? (
              <p className="text-[0.65rem] font-semibold tracking-[0.22em] text-[var(--gc-gold)] uppercase">
                {milestoneLabel(sheet.photos[0].milestone)}
              </p>
            ) : null}
            <p className="mt-2 font-serif text-sm leading-5 italic">{sheet.photos[0]?.caption || "A quiet page."}</p>
          </div>
          {pageNumber ? (
            <p className="text-center text-[0.65rem] tracking-[0.16em] text-[var(--gc-gold)]">{pageNumber}</p>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
