import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditionBook } from "@/components/digital/edition-book";
import { OwnerPublicBar } from "@/components/owner-public-bar";
import { loadOwnedChronicle } from "@/lib/data";
import { chronicleIdForEditionToken } from "@/lib/digital/access";
import { editionUrl, loadEditionByToken } from "@/lib/digital/edition-link";
import { signEditionFilms } from "@/lib/digital/films";
import { loadSavedPicksAdmin } from "@/lib/digital/selection";
import { sourceFromOwned } from "@/lib/digital/source";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ token: string }> }): Promise<Metadata> {
  const { token } = await params;
  const edition = await loadEditionByToken(token);
  const image = [{ url: "/edition/" + token + "/og", width: 1200, height: 630, alt: edition ? edition.source.name + "'s Digital Edition · Golden Chronicle" : "Golden Chronicle" }];
  const title = edition ? edition.source.name + "'s Digital Edition · Golden Chronicle" : "Digital Edition";
  const description = edition
    ? "Turn the pages of " + edition.source.name + "'s Golden Chronicle Digital Edition."
    : "A Golden Chronicle Digital Edition, opened by its private link.";
  return {
    title,
    description,
    robots: { index: false, follow: false, nocache: true },
    referrer: "no-referrer",
    openGraph: { title, description, siteName: "Golden Chronicle", type: "website", images: image },
    twitter: { card: "summary_large_image", title, description, images: image },
  };
}


/** The private web page of a purchased Digital Edition, opened by its secret link. */
export default async function EditionPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const found = await chronicleIdForEditionToken(token);
  if (!found) notFound();
  const admin = found.admin as unknown as Parameters<typeof loadOwnedChronicle>[0];
  const owned = await loadOwnedChronicle(admin, found.chronicleId);
  if (!owned) notFound();
  const [films, picks] = await Promise.all([
    signEditionFilms(admin, owned.media, owned.events),
    loadSavedPicksAdmin(found.admin, found.chronicleId, "edition"),
  ]);
  return (
    <>
    <OwnerPublicBar editionToken={token} />
    <EditionBook
      source={sourceFromOwned(owned, { films, editionPhotoIds: picks })}
      downloadHref={"/edition/" + token + "/pdf"}
      share={{ url: editionUrl(token), qrSrc: "/edition/" + token + "/qr", cardHref: "/edition/" + token + "/card" }}
    />
    </>
  );
}
