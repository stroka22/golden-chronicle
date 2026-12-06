import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";

export function toolMetadata(title: string, description: string, path: string): Metadata {
  const url = new URL(path, siteConfig.url).toString();
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", siteName: siteConfig.name },
    twitter: { card: "summary_large_image", title, description },
  };
}
