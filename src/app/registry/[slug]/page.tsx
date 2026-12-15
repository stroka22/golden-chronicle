import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { ChronicleView } from "@/components/chronicle-view";
import {
  getSession,
  loadChronicleBySlug,
  loadChroniclePhotos,
  loadChronicleProfile,
  loadSharedChronicle,
  loadSharedProfile,
  sortEvents,
  sortMedia,
  sortSections,
  toViewModel,
} from "@/lib/data";
import { chronicleImagePath, isShareToken } from "@/lib/chronicle-extras";
import { createClient } from "@/lib/supabase/server";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ token?: string }>;
};

const loadReadable = cache(async function loadReadable(slug: string, token?: string) {
  const supabase = await createClient();
  if (!supabase) return null;
  const session = await getSession();
  const direct = await loadChronicleBySlug(supabase, slug);
  if (direct && (direct.privacy === "public" || direct.owner_id === session.userId)) {
    const [photoLoad, profile] = await Promise.all([
      loadChroniclePhotos(supabase, direct.id),
      loadChronicleProfile(supabase, direct.id),
    ]);
    const model = await toViewModel(
      supabase,
      direct,
      sortSections(direct.chronicle_sections),
      sortEvents(direct.life_events),
      sortMedia(direct.media),
      photoLoad.photos,
      profile,
    );
    return {
      model,
      privacy: direct.privacy,
      shareToken: null as string | null,
      preview: direct.owner_id === session.userId && direct.privacy !== "public" ? direct.privacy : null,
      indexable: direct.privacy === "public",
    };
  }
  if (token) {
    const [shared, profile] = await Promise.all([
      loadSharedChronicle(supabase, slug, token),
      loadSharedProfile(supabase, slug, token),
    ]);
    if (shared) {
      const model = await toViewModel(
        supabase,
        shared.chronicle,
        shared.sections,
        shared.events,
        shared.media,
        shared.photos,
        profile,
      );
      return { model, privacy: "link" as const, shareToken: token, preview: null, indexable: false };
    }
  }
  return null;
});

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const query = await searchParams;
  const readable = await loadReadable(slug, query.token);
  if (!readable) {
    return { title: "Golden Chronicle", robots: { index: false, follow: false } };
  }
  const description =
    readable.model.dedication ||
    `${readable.model.name} — a Chronicle in the Golden Registry.`;
  const title = readable.model.name;
  const path = `/registry/${slug}`;
  // Relative URLs resolve against metadataBase (the site URL) in the root layout. A secret link's
  // preview needs its token, which the shared URL already carries; public cards never get one.
  const image = chronicleImagePath(slug, readable.privacy === "link" && isShareToken(readable.shareToken) ? readable.shareToken : null);
  const imageAlt = readable.model.portraitUrl ? `${title}, a Golden Retriever · Golden Chronicle` : `${title} · Golden Chronicle`;
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: readable.indexable ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      title: `${title} · Golden Chronicle`,
      description,
      url: path,
      type: "article",
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image, alt: imageAlt }],
    },
  };
}

export default async function ChroniclePage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const query = await searchParams;
  const readable = await loadReadable(slug, query.token);
  if (!readable) notFound();
  const preview = readable.preview === "private" || readable.preview === "link" ? readable.preview : null;
  return <ChronicleView model={readable.model} preview={preview} />;
}
