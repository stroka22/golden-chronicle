import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  modifiedTime?: string;
};

// A page-level openGraph object replaces the inherited one, including the root
// opengraph-image, so every page names that image again.
const openGraphImages = [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Golden Chronicle seal" }];

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  modifiedTime,
}: PageMetadataInput): Metadata {
  const shared = { title, description, url: path, siteName: siteConfig.name, images: openGraphImages };
  const openGraph: Metadata["openGraph"] = modifiedTime
    ? { ...shared, type: "article", modifiedTime }
    : { ...shared, type: "website" };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph,
    twitter: { card: "summary_large_image", title, description, images: openGraphImages },
  };
}
