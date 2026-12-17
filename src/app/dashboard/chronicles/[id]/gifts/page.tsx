import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ChronicleBackBar } from "@/components/chronicle-back-bar";
import { GiftMaker, type GiftPickerPhoto } from "@/components/gifts/gift-maker";
import { Notice } from "@/components/ui";
import { getSession, loadOwnedChronicle, toViewModel } from "@/lib/data";
import { isAllowedImageUrl } from "@/lib/gifts/zazzle";
import { earlierPhotosToShow } from "@/lib/keepsake/library";

export const metadata: Metadata = { title: "Make gifts", robots: { index: false, follow: false } };

export default async function ChronicleGiftsPage({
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

  const libraryIds = owned.photos.map((photo) => photo.id);
  const earlier = earlierPhotosToShow(
    owned.media.filter((item) => item.kind === "photo"),
    libraryIds,
  );
  const view = earlier.length > 0 ? await toViewModel(session.supabase, owned.chronicle, [], [], earlier) : null;
  const earlierById = new Map((view?.gallery ?? []).map((item) => [item.id, item]));
  // Zazzle's preview service reads the photograph from its URL, so only URLs on the allowed hosts are passed.
  const previewable = (url: string | null | undefined) => (url && isAllowedImageUrl(url) ? url : null);

  const photos: GiftPickerPhoto[] = [
    ...owned.photos.map((photo) => ({
      id: photo.id,
      thumb: photo.thumbUrl ?? photo.url,
      preview: previewable(photo.thumbUrl) ?? previewable(photo.url),
      caption: photo.caption,
      isCover: photo.isCover,
    })),
    ...earlier.flatMap((item) => {
      const shown = earlierById.get(item.id);
      if (!shown?.url) return [];
      return [
        {
          id: item.id,
          thumb: shown.url,
          preview: previewable(shown.url),
          caption: item.caption,
          isCover: owned.chronicle.portrait_path === item.storage_path,
        },
      ];
    }),
  ];
  const name = owned.chronicle.name;

  return (
    <article className="mx-auto w-full min-w-0 max-w-3xl px-4 pb-12 sm:px-8">
      <ChronicleBackBar
        href={"/dashboard/chronicles/" + id}
        label={name + "'s Chronicle"}
        trail={[
          { href: "/dashboard", label: "Your Chronicles" },
          { href: "/dashboard/chronicles/" + id, label: name + "'s Chronicle" },
        ]}
        current="Make gifts"
      />
      <p className="mt-8 text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">Gifts</p>
      <h1 className="mt-2 text-4xl">Make gifts with {name}&apos;s photos</h1>
      <p className="mt-3 text-lg leading-8 text-[var(--gc-brown-soft)]">
        Turn a favorite Chronicle photo into a mug, blanket, canvas, ornament, framed print or 2027 calendar.
      </p>
      {query.notice ? (
        <div className="mt-6">
          <Notice notice={query.notice} />
        </div>
      ) : null}
      <GiftMaker chronicleId={id} name={name} photos={photos} />
      {photos.length === 0 ? (
        <p className="mt-4 text-sm">
          <Link href={"/dashboard/chronicles/" + id + "#photographs"} className="font-semibold text-[#1F3D2E]">
            Go to Photos and films
          </Link>
        </p>
      ) : null}
    </article>
  );
}
