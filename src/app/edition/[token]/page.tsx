import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditionWeb } from "@/components/digital/edition-web";
import { loadOwnedChronicle } from "@/lib/data";
import { chronicleIdForEditionToken } from "@/lib/digital/access";
import { sourceFromOwned } from "@/lib/digital/source";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Digital Edition",
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer",
};

/** The private web page of a purchased Digital Edition, opened by its secret link. */
export default async function EditionPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const found = await chronicleIdForEditionToken(token);
  if (!found) notFound();
  const owned = await loadOwnedChronicle(found.admin as unknown as Parameters<typeof loadOwnedChronicle>[0], found.chronicleId);
  if (!owned) notFound();
  return <EditionWeb source={sourceFromOwned(owned)} />;
}
