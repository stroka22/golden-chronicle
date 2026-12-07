import Link from "next/link";
import type { ReactNode } from "react";
import { articleLd, breadcrumbLd, JsonLd, webApplicationLd } from "@/components/json-ld";
import type { ToolSource } from "@/data/tool-sources";

export const panelClass = "rounded-2xl border border-[var(--gc-line)] bg-white/75 p-5 sm:p-7";
export const textLinkClass = "inline-flex min-h-11 items-center text-[#143047] underline decoration-[#9a6b22] underline-offset-4";

export type ToolSchema =
  | { type: "application" }
  | { type: "article"; modified: string; published?: string }
  | { type: "none" };

export function ToolPage({
  title, description, path, children, eyebrow = "The Golden toolkit", schema = { type: "application" },
}: {
  title: string; description: string; path: string; children: ReactNode; eyebrow?: string; schema?: ToolSchema;
}) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Tools", path: "/tools" },
    ...(path === "/tools" ? [] : [{ name: title, path }]),
  ];
  const structured =
    schema.type === "article"
      ? articleLd({ title, description, path, reviewed: schema.modified, published: schema.published })
      : schema.type === "application"
        ? webApplicationLd({ title, description, path, applicationCategory: "UtilitiesApplication" })
        : null;
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8 sm:py-12">
      <JsonLd data={breadcrumbLd(crumbs)} />
      {structured ? <JsonLd data={structured} /> : null}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-x-3 text-sm">
        <Link href="/" className={textLinkClass}>Home</Link>
        <span aria-hidden="true">/</span>
        {path === "/tools" ? <span aria-current="page">Tools</span> : <>
          <Link href="/tools" className={textLinkClass}>Tools</Link>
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

export function Sources({ sources }: { sources: readonly ToolSource[] }) {
  return (
    <section aria-labelledby="sources-heading" className={`${panelClass} text-sm`}>
      <h2 id="sources-heading" className="text-2xl">Sources</h2>
      <ul className="mt-3 space-y-3">
        {sources.map((source) => (
          <li key={source.url}>
            <a href={source.url} className={textLinkClass}>{source.title}</a>
            <p className="text-[var(--gc-brown-soft)]">{source.publisher} · {source.year}.</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function VetNote() {
  return <p className="rounded-xl border-l-4 border-[#9a6b22] bg-[#f6e8c9] p-4 text-sm leading-6">
    <strong>Not veterinary advice — check with your vet.</strong> Use this tool to prepare questions, not to diagnose a condition or replace an individual care plan.
  </p>;
}
