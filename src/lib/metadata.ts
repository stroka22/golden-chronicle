import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  modifiedTime?: string;
};

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  modifiedTime,
}: PageMetadataInput): Metadata {
  const openGraph: Metadata["openGraph"] = modifiedTime
    ? { type: "article", title, description, url: path, siteName: siteConfig.name, modifiedTime }
    : { type: "website", title, description, url: path, siteName: siteConfig.name };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph,
  };
}
