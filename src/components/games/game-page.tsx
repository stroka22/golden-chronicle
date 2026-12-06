import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/config";

export const panelClass = "rounded-2xl border border-[var(--gc-line)] bg-white/75 p-5 sm:p-7";
export const textLinkClass = "inline-flex min-h-11 items-center text-[#143047] underline decoration-[#9a6b22] underline-offset-4";

/**
 * Shared shell for /games pages: GameApplication JSON-LD, a breadcrumb
 * (Home / Tools / Games), and one h1 with the page's real description.
 */
export function GamePage({
  title, description, path, children, eyebrow = "The Golden games room",
}: {
  title: string; description: string; path: string; children: ReactNode; eyebrow?: string;
}) {
  const application = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: title,
    description,
    url: new URL(path, siteConfig.url).toString(),
    applicationCategory: "GameApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: siteConfig.name },
  };
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Tools", path: "/tools" },
    { name: "Games", path: "/games" },
    ...(path === "/games" ? [] : [{ name: title, path }]),
  ];
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: new URL(crumb.path, siteConfig.url).toString(),
    })),
  };
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8 sm:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(application).replaceAll("<", "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replaceAll("<", "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-x-3 text-sm">
        <Link href="/" className={textLinkClass}>Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/tools" className={textLinkClass}>Tools</Link>
        <span aria-hidden="true">/</span>
        {path === "/games" ? <span aria-current="page">Games</span> : <>
          <Link href="/games" className={textLinkClass}>Games</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{title}</span>
        </>}
      </nav>
      <header className="mb-8 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.22em] text-[var(--gc-brown-soft)] uppercase">{eyebrow}</p>
        <h1 className="mt-3 font-serif text-4xl text-[#143047] sm:text-5xl">{title}</h1>
        <p className="mt-4 text-lg leading-8 text-[var(--gc-brown-soft)]">{description}</p>
      </header>
      <div className="space-y-8">{children}</div>
    </div>
  );
}
