import Link from "next/link";
import { EditionShare } from "@/components/digital/edition-share";
import { EditionSeal } from "@/components/digital/edition-seal";
import { WallpaperPicker, type WallpaperPhoto } from "@/components/digital/wallpaper-picker";
import { editionFormats, type EditionFormat } from "@/lib/digital/edition-plan";
import { posterSizes, type PosterSize } from "@/lib/digital/poster-document";
import { digitalEdition, formatPrice, milestonePoster, phoneWallpapers } from "@/lib/digital/products";

export type ShelfState = {
  name: string;
  years: string | null;
  photoCount: number;
  coverUrl: string | null;
  /** The Digital Edition is bought for this Chronicle. */
  purchased: boolean;
  /** Stripe and the database are set up, so the checkout button can work. */
  checkoutReady: boolean;
  /** Absolute URL of the private web page, once bought. */
  editionLink: string | null;
  /** QR PNG and printable card for the private link. */
  shareAssets?: { qrSrc: string; cardHref: string } | null;
  freeBookHref: string;
  editionHref: (format: EditionFormat) => string;
  posterHref: (size: PosterSize) => string;
  wallpaperHref: string;
  wallpapers: { suggested: WallpaperPhoto[]; all: WallpaperPhoto[] };
  /** POST target and hidden field for checkout; null on the sample page. */
  checkout: { action: string; chronicleId: string } | null;
  /** POST target for redeeming a gift code; null on the sample page. */
  redeemAction?: string | null;
};

const price = formatPrice(digitalEdition.priceCents, digitalEdition.currency);
const goldButton =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-[#E3BD6B] px-5 text-sm font-semibold text-[#1F3D2E] no-underline";
const outlineOnDark =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-[#E3BD6B] px-5 text-sm font-semibold text-[#F8F2E7] no-underline";
const pineButton =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-[#1F3D2E] px-5 text-sm font-semibold text-[#F8F2E7] no-underline";

function CoverPreview({ name, years, coverUrl }: { name: string; years: string | null; coverUrl: string | null }) {
  return (
    <div className="relative mx-auto aspect-[17/22] w-40 shrink-0 bg-[#1F3D2E] p-2 shadow-[0_18px_40px_rgba(20,30,20,0.35)] sm:w-44" aria-label={"Cover preview: " + name}>
      <div className="flex h-full flex-col items-center border border-[#E3BD6B]/80 px-2 pt-3 pb-2 text-center">
        <EditionSeal size={30} onDark />
        <span className="mt-1.5 text-[6px] font-semibold tracking-[0.24em] text-[#E3BD6B] uppercase">The Digital Edition</span>
        <span className="mt-1.5 block min-h-0 w-[78%] flex-1 border-2 border-[#E3BD6B] bg-[#2F5A43]">
          {coverUrl ? (
            // eslint-disable-next-line @next/next/no-img-element -- signed storage URL
            <img src={coverUrl} alt="" className="h-full w-full object-cover" />
          ) : null}
        </span>
        <span className="mt-1.5 max-w-full truncate font-serif text-sm leading-tight text-[#F8F2E7]">{name}</span>
        {years ? <span className="mb-0.5 text-[6px] tracking-[0.2em] text-[#E3BD6B]">{years}</span> : null}
      </div>
    </div>
  );
}

export function DigitalShelf({ state }: { state: ShelfState }) {
  const noPhotos = state.photoCount === 0;
  return (
    <div className="grid gap-8">
      <section aria-labelledby="edition-heading" className="overflow-hidden rounded-3xl bg-[#1F3D2E] text-[#F8F2E7]">
        <div className="grid gap-6 p-5 sm:grid-cols-[1fr_auto] sm:p-8">
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.28em] text-[#E3BD6B] uppercase">The Digital Edition</p>
            <h2 id="edition-heading" className="mt-2 text-3xl text-[#F8F2E7]">
              {digitalEdition.name}
            </h2>
            <p className="mt-2 text-lg text-[#F8F2E7]/90">
              A finished keepsake made from {state.name}&apos;s photographs and milestones.{" "}
              <span className="font-semibold whitespace-nowrap text-[#E3BD6B]">{price}</span>, one payment for this Chronicle.
            </p>
            <ul className="mt-5 grid list-none gap-2.5 p-0">
              {digitalEdition.includes.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-6">
                  <span aria-hidden="true" className="mt-2 size-2 shrink-0 rotate-45 bg-[#E3BD6B]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <CoverPreview name={state.name} years={state.years} coverUrl={state.coverUrl} />
        </div>
        <div className="border-t border-[#E3BD6B]/30 bg-[#18322A] p-5 sm:px-8">
          {state.purchased ? (
            <div>
              <p className="text-sm font-semibold text-[#E3BD6B]">Yours for this Chronicle.</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {(Object.keys(editionFormats) as EditionFormat[]).map((format) => (
                  <a key={format} href={state.editionHref(format)} className={format === "print" ? goldButton : outlineOnDark} download>
                    {format === "print" ? "Download for printing" : "Download for phones"}
                  </a>
                ))}
              </div>
              <p className="mt-2 text-sm text-[#F8F2E7]/75">
                Made fresh each time, so new photographs and milestones are included. Up to {digitalEdition.photoCap} photographs are placed, milestones first; every life event is listed.
              </p>
              {state.editionLink ? (
                <div className="mt-5 rounded-2xl bg-[#F8F2E7] p-4 text-[var(--gc-brown-deep)]">
                  <p className="text-sm font-semibold">Private web page</p>
                  <p className="text-sm text-[var(--gc-brown-soft)]">Anyone with this link can read the edition. It is not listed or searchable.</p>
                  <div className="mt-3">
                    <EditionShare
                      url={state.editionLink}
                      name={state.name}
                      qrSrc={state.shareAssets?.qrSrc ?? state.editionLink}
                      cardHref={state.shareAssets?.cardHref ?? state.editionLink}
                    />
                  </div>
                </div>
              ) : null}
            </div>
          ) : state.checkoutReady && state.checkout ? (
            <form action={state.checkout.action} method="post" className="flex flex-wrap items-center gap-3">
              <input type="hidden" name="chronicleId" value={state.checkout.chronicleId} />
              <button type="submit" className={goldButton} disabled={noPhotos}>
                Get the Digital Edition · {price}
              </button>
              <span className="text-sm text-[#F8F2E7]/75">
                {noPhotos ? "Add photographs first." : "Secure checkout with Stripe. You come back here when it is done."}
              </span>
            </form>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" disabled aria-disabled="true" className={goldButton + " cursor-not-allowed opacity-60"}>
                Checkout opens soon · {price}
              </button>
              <p className="text-sm text-[#F8F2E7]/80">Payments are not connected yet, so the edition cannot be bought today. Nothing will be charged.</p>
            </div>
          )}
          {!state.purchased && state.redeemAction && state.checkout ? (
            <details className="mt-4 rounded-2xl border border-[#E3BD6B]/30 px-4 py-3">
              <summary className="cursor-pointer text-sm font-semibold text-[#E3BD6B]">Have a gift code?</summary>
              <form action={state.redeemAction} method="post" className="mt-3 flex flex-col gap-3 sm:flex-row">
                <input type="hidden" name="chronicleId" value={state.checkout.chronicleId} />
                <label className="sr-only" htmlFor="gift_code">
                  Gift code
                </label>
                <input
                  id="gift_code"
                  name="code"
                  required
                  autoComplete="off"
                  autoCapitalize="characters"
                  spellCheck={false}
                  placeholder="ABCD-EFGH-JKMN"
                  className="min-h-11 w-full rounded-full border border-[#E3BD6B]/50 bg-[#F8F2E7] px-4 text-base tracking-[0.12em] text-[var(--gc-brown-deep)] uppercase"
                />
                <button type="submit" className={outlineOnDark + " shrink-0"}>
                  Redeem for {state.name}
                </button>
              </form>
              <p className="mt-2 text-xs text-[#F8F2E7]/70">A gift code unlocks the Digital Edition for one Chronicle.</p>
            </details>
          ) : null}
          {state.checkout ? (
            <p className="mt-4 text-sm text-[#F8F2E7]/80">
              Know another Golden owner?{" "}
              <a href="/gift" className="font-semibold text-[#E3BD6B] underline underline-offset-4">
                Give the Digital Edition as a gift
              </a>
              .
            </p>
          ) : null}
        </div>
      </section>

      <section aria-labelledby="poster-heading" className="rounded-3xl border border-[var(--gc-line)] bg-white/70 p-5 sm:p-8">
        <p className="text-xs font-semibold tracking-[0.28em] text-[#8E2C3F] uppercase">Printable</p>
        <h2 id="poster-heading" className="mt-2 text-3xl">
          {milestonePoster.name}
        </h2>
        <p className="mt-2 text-[var(--gc-brown-soft)]">
          One large photograph and up to {milestonePoster.tiles} milestone photos with their dates, under {state.name}&apos;s name and years. The main photo leads; milestones come first.
        </p>
        {noPhotos ? (
          <p className="mt-4 text-sm font-semibold">Add photographs to make a poster.</p>
        ) : (
          <div className="mt-4 flex flex-wrap gap-3">
            {(Object.keys(posterSizes) as PosterSize[]).map((size) => (
              <a key={size} href={state.posterHref(size)} className={size === "letter" ? pineButton : "inline-flex min-h-11 items-center justify-center rounded-full border border-[#1F3D2E] px-4 text-sm font-semibold text-[#1F3D2E] no-underline"} download>
                {posterSizes[size].label}
              </a>
            ))}
          </div>
        )}
        <p className="mt-3 text-sm text-[var(--gc-brown-soft)]">
          PDF. 8.5 × 11 in prints at home. The larger sizes are for a print shop.
          {milestonePoster.access === "free" ? " No charge." : " Included with the Digital Edition."}
        </p>
      </section>

      <section aria-labelledby="wallpaper-heading" className="rounded-3xl border border-[var(--gc-line)] bg-white/70 p-5 sm:p-8">
        <p className="text-xs font-semibold tracking-[0.28em] text-[#8E2C3F] uppercase">For your phone</p>
        <h2 id="wallpaper-heading" className="mt-2 text-3xl">
          {phoneWallpapers.name}
        </h2>
        <p className="mt-2 text-[var(--gc-brown-soft)]">
          Any photo from the library, cropped for a phone screen. The name sits low, clear of the clock.
          {phoneWallpapers.access === "free" ? " No charge." : " Included with the Digital Edition."}
        </p>
        {noPhotos ? (
          <p className="mt-4 text-sm font-semibold">Add photographs to make wallpapers.</p>
        ) : (
          <div className="mt-5">
            <WallpaperPicker suggested={state.wallpapers.suggested} all={state.wallpapers.all} name={state.name} years={state.years} hrefFor={state.wallpaperHref} />
          </div>
        )}
      </section>

      <p className="text-sm text-[var(--gc-brown-soft)]">
        The keepsake book PDF stays free.{" "}
        <Link href={state.freeBookHref} className="font-semibold text-[var(--gc-accent)]">
          Compose the free keepsake book
        </Link>
      </p>
    </div>
  );
}
