import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { DigitalShelf } from "@/components/digital/digital-shelf";
import { ChronicleBackBar } from "@/components/chronicle-back-bar";
import { chronicleKeepsakeLinks, KeepsakeCompare } from "@/components/keepsake-compare";
import { hardcoverStatus } from "@/lib/hardcover/checkout";
import { Notice } from "@/components/ui";
import { siteConfig } from "@/lib/config";
import { getSession, loadOwnedChronicle } from "@/lib/data";
import { loadEditionAccess } from "@/lib/digital/access";
import { checkoutReadiness } from "@/lib/digital/checkout";
import { suggestedWallpapers } from "@/lib/digital/picks";
import { phoneWallpapers } from "@/lib/digital/products";
import { selectEditionPhotos, yearsLine } from "@/lib/digital/stages";
import { loadSavedPicks } from "@/lib/digital/selection";
import { digitalEdition } from "@/lib/digital/products";
import { EditionPhotoStep } from "@/components/digital/edition-photo-step";

export const metadata: Metadata = { title: "Digital Edition", robots: { index: false, follow: false } };

export default async function DigitalKeepsakesPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; checkout?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const session = await getSession();
  if (!session.supabase || !session.userId) redirect("/login");
  const owned = await loadOwnedChronicle(session.supabase, id);
  if (!owned || owned.chronicle.owner_id !== session.userId) notFound();
  const access = await loadEditionAccess(session.supabase, id);
  const picks = await loadSavedPicks(session.supabase, id, "edition");
  const photos = owned.photos;
  const toPick = (photo: (typeof photos)[number]) => ({ id: photo.id, thumb: photo.thumbUrl ?? photo.url, caption: photo.caption });
  const cover = photos.find((photo) => photo.isCover) ?? photos[0] ?? null;
  const base = "/api/digital/" + id;
  const notice = query.notice ?? (query.checkout === "cancelled" ? "Checkout was cancelled. Nothing was charged." : undefined);

  return (
    <article className="mx-auto w-full min-w-0 max-w-3xl px-4 pb-10 sm:px-8 sm:pb-12">
      <ChronicleBackBar
        href={"/dashboard/chronicles/" + id}
        label={owned.chronicle.name + "'s Chronicle"}
        trail={[
          { href: "/dashboard", label: "Your Chronicles" },
          { href: "/dashboard/chronicles/" + id, label: owned.chronicle.name + "'s Chronicle" },
        ]}
        current="Digital Edition"
      />
      <p className="mt-8 text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">Digital keepsakes</p>
      <h1 className="mt-2 text-4xl">Made from {owned.chronicle.name}&apos;s Chronicle</h1>
      <p className="mt-3 text-lg leading-8 text-[var(--gc-brown-soft)]">
        Keepsakes made from the photographs and milestones you have added. Add more and they appear the next time you download.
      </p>
      {notice ? (
        <div className="mt-6">
          <Notice notice={notice} />
        </div>
      ) : null}
      <div className="mt-8">
        <EditionPhotoStep
          chronicleId={id}
          photos={photos.map((photo) => ({
            id: photo.id,
            thumb: photo.thumbUrl ?? photo.url,
            caption: photo.caption,
            date: photo.takenOn,
            isCover: photo.isCover,
            milestone: Boolean(photo.milestone),
          }))}
          automaticIds={selectEditionPhotos(
            [...photos].sort((a, b) => (a.takenOn ?? "9999-12-31").localeCompare(b.takenOn ?? "9999-12-31") || a.position - b.position),
            digitalEdition.photoCap,
          ).map((photo) => photo.id)}
          savedIds={picks.ids}
          cap={digitalEdition.photoCap}
        />
      </div>
      <div className="mt-8">
        <DigitalShelf
          state={{
            name: owned.chronicle.name,
            years: yearsLine({ birthDate: owned.chronicle.birth_date, passingDate: owned.chronicle.passing_date, status: owned.chronicle.status }),
            photoCount: photos.length,
            coverUrl: cover ? (cover.thumbUrl ?? cover.url) : null,
            purchased: access.purchased,
            checkoutReady: checkoutReadiness().ready && access.problem === null,
            editionLink: access.linkToken ? siteConfig.url + "/edition/" + access.linkToken : null,
            shareAssets: access.linkToken ? { qrSrc: "/edition/" + access.linkToken + "/qr", cardHref: "/edition/" + access.linkToken + "/card" } : null,
            freeBookHref: "/dashboard/chronicles/" + id + "/book",
            editionHref: (format) => base + "/edition?format=" + format,
            posterHref: (size) => base + "/poster?size=" + size,
            wallpaperHref: base + "/wallpaper",
            wallpapers: { suggested: suggestedWallpapers(photos, phoneWallpapers.suggested).map(toPick), all: photos.map(toPick) },
            checkout: { action: "/api/digital/checkout", chronicleId: id },
            redeemAction: access.problem === null ? "/api/digital/gift/redeem" : null,
          }}
        />
      </div>
      <KeepsakeCompare links={chronicleKeepsakeLinks(id)} hardcoverOpen={hardcoverStatus().open} id="keepsake-compare" />
    </article>
  );
}
