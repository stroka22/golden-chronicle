import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cache } from "react";
import { ChronicleView } from "@/components/chronicle-view";
import { OwnerPublicBar } from "@/components/owner-public-bar";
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
import { previewVersion, storagePathOf } from "@/lib/preview-version";
import { createClient } from "@/lib/supabase/server";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ token?: string }>;
};

const privateDescription =
  "This Chronicle is private. A free Chronicle to keep all your Golden's records and memories in one safe place. Golden Chronicle, for every chapter of a Golden's life.";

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
    // A private Chronicle, a retired secret link, or an unknown address. Link previews (iMessage,
    // WhatsApp) skip pages that answer 404, so this answers 200 with a branded card that names no dog.
    return {
      title: "A Golden's Chronicle",
      description: privateDescription,
      robots: { index: false, follow: false },
      openGraph: {
        title: "A Golden's Chronicle · Golden Chronicle",
        description: privateDescription,
        siteName: "Golden Chronicle",
        type: "website",
        images: [{ url: "/registry/preview-card/private", width: 1200, height: 630, alt: "Golden Chronicle seal" }],
      },
      twitter: {
        card: "summary_large_image",
        title: "A Golden's Chronicle · Golden Chronicle",
        description: privateDescription,
        images: [{ url: "/registry/preview-card/private", alt: "Golden Chronicle seal" }],
      },
    };
  }
  const description =
    readable.model.dedication ||
    `${readable.model.name} — a Chronicle in the Golden Registry.`;
  const title = readable.model.name;
  const path = `/registry/${slug}`;
  // Relative URLs resolve against metadataBase (the site URL) in the root layout. A secret link's
  // preview needs its token, which the shared URL already carries; public cards never get one.
  const cover = readable.model.photos.find((photo) => photo.isCover) ?? null;
  const version = previewVersion([
    "card-v2",
    readable.privacy,
    readable.model.name,
    readable.model.status,
    readable.model.birthDate,
    readable.model.passingDate,
    readable.model.portraitUrl ? "photo" : "nophoto",
    storagePathOf(readable.model.portraitUrl),
    cover?.id,
  ]);
  const image = chronicleImagePath(
    slug,
    readable.privacy === "link" && isShareToken(readable.shareToken) ? readable.shareToken : null,
    version,
  );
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
  if (!readable) return <PrivateChronicle />;
  const preview = readable.preview === "private" || readable.preview === "link" ? readable.preview : null;
  return (
    <>
      <OwnerPublicBar slug={slug} />
      <ChronicleView model={readable.model} preview={preview} />
    </>
  );
}

/** Shown when a Chronicle link cannot be opened by this visitor: private, retired, or unknown. Names no dog. */
function PrivateChronicle() {
  return (
    <article className="mx-auto max-w-xl px-4 py-14 text-center sm:px-8 sm:py-20">
      <Image src="/golden-chronicle-seal.png" alt="Golden Chronicle seal" width={112} height={112} className="mx-auto" />
      <p className="mt-6 text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">Golden Chronicle</p>
      <h1 className="mt-3 text-4xl">This Chronicle is private.</h1>
      <p className="mt-4 text-lg leading-8 text-[var(--gc-brown-soft)]">
        Its owner keeps it private, or the link has been retired or mistyped. Ask the owner for a secret link if they meant to share it.
      </p>
      <div className="mt-8 grid gap-3 sm:flex sm:justify-center">
        <Link
          href="/signup"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#8c1c3a] px-6 text-base font-semibold text-[#fcf7ee] no-underline"
        >
          Create your Chronicle
        </Link>
        <Link
          href="/chronicles"
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-[var(--gc-accent)] px-6 text-base font-semibold text-[var(--gc-accent)] no-underline"
        >
          What is a Chronicle?
        </Link>
      </div>
    </article>
  );
}
