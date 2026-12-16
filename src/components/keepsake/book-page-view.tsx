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
  | { kind: "title"; title: string; years: string; dedication: string; coverUrl?: string | null }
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

/**
 * The free keepsake book's cover: cream, a fine gold double frame, the seal, the main photograph in a
 * gold mat, and the name in Fraunces. The seal stands in for the photograph when there is none.
 */
function CoverView({
  sheet,
  trim,
}: {
  sheet: Extract<PreviewSheet, { kind: "title" }>;
  trim: TrimSize;
}) {
  const letter = trim === "letter";
  return (
    <div className="relative flex h-full w-full flex-col items-center bg-[#F8F2E7] px-[9%] pt-[7%] pb-[6%] text-center text-[#3b2a1a]">
      <div className="pointer-events-none absolute inset-[3.2%] border border-[#C4922A]" />
      <div className="pointer-events-none absolute inset-[4.4%] border border-[#E3BD6B]" />
      {/* eslint-disable-next-line @next/next/no-img-element -- small static brand asset */}
      <img src="/golden-chronicle-seal.png" alt="" className={"relative " + (letter ? "w-[15%]" : "w-[14%]")} />
      <p className="relative mt-[2.5%] text-[0.6rem] font-semibold tracking-[0.34em] text-[#8E2C3F] uppercase sm:text-xs">A Golden&apos;s Chronicle</p>
      <div className={"relative mt-[3.5%] flex items-center justify-center " + (letter ? "h-[50%] w-[74%]" : "h-[46%] w-[62%]")}>
        {sheet.coverUrl ? (
          <div className="relative h-full w-full border-[3px] border-[#C4922A] bg-[#E3BD6B] p-[3px] shadow-[0_10px_24px_rgba(59,42,26,0.18)]">
            <div className="relative h-full w-full overflow-hidden">
              <Image src={sheet.coverUrl} alt="" fill unoptimized sizes="(max-width: 768px) 70vw, 320px" className="object-cover" />
            </div>
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element -- small static brand asset
          <img src="/golden-chronicle-seal.png" alt="" className="h-full max-h-full object-contain" />
        )}
      </div>
      <h3 className="relative mt-[4%] font-serif text-[2.1rem] leading-none text-[#1F3D2E] sm:text-5xl">{sheet.title}</h3>
      {sheet.years ? <p className="relative mt-[2%] text-[0.65rem] tracking-[0.24em] text-[#6a4b2a] uppercase sm:text-xs">{sheet.years}</p> : null}
      {sheet.dedication ? (
        <p className="relative mt-[2%] line-clamp-2 max-w-full px-2 font-serif text-xs leading-5 italic text-[#6a4b2a]">{sheet.dedication}</p>
      ) : null}
      <p className="relative mt-auto pt-[2%] text-[0.55rem] font-semibold tracking-[0.3em] text-[#8a6a2a] uppercase">Golden Chronicle</p>
    </div>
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
      {sheet.kind === "title" ? <CoverView sheet={sheet} trim={trim} /> : null}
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
