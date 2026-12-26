import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { articleLd, breadcrumbLd, JsonLd } from "@/components/json-ld";
import { buttonClass, kickerClass } from "@/components/ui";
import type { HeroImage, HistoryImage, Section, SiteLink, Source, StageInfo } from "@/content/types";
import { getSession } from "@/lib/data";
import { formatIsoDate } from "@/lib/dates";

export type Crumb = { label: string; href?: string; visible?: boolean };

export function PageIntro({ kicker, title, children }: { kicker: string; title: string; children?: ReactNode }) {
  return (
    <header>
      <p data-pagefind-ignore="" className={kickerClass}>{kicker}</p>
      <h1 className="mt-3 text-4xl text-[var(--gc-brown-deep)] sm:text-5xl">{title}</h1>
      <div className="my-6 h-px w-16 bg-[var(--gc-gold)]" />
      {children ? <div className="max-w-2xl space-y-4 text-lg leading-8 text-[var(--gc-brown-soft)]">{children}</div> : null}
    </header>
  );
}

/**
 * JSON-LD trail for a visible breadcrumb. The last crumb falls back to `currentPath`.
 * A crumb with no URL at all is left out of the structured data (never emitted without `item`),
 * because Google requires `item` on every ListItem except the last.
 */
export function breadcrumbTrail(items: Crumb[], currentPath?: string): { name: string; path: string }[] {
  return items.flatMap((item, index) => {
    const path = item.href ?? (index === items.length - 1 ? currentPath : undefined);
    return path ? [{ name: item.label, path }] : [];
  });
}

export function Breadcrumbs({ items, currentPath }: { items: Crumb[]; currentPath?: string }) {
  const trail = breadcrumbTrail(items, currentPath);
  const visible = items.filter((item) => item.visible !== false);

  return (
    <nav aria-label="Breadcrumb" data-pagefind-ignore="" className="text-sm text-[var(--gc-brown-soft)]">
      {trail.length > 1 ? <JsonLd data={breadcrumbLd(trail)} /> : null}
      <ol className="flex flex-wrap items-center gap-x-2">
        {visible.map((item, index) => (
          <li key={`${index}-${item.label}`} className="flex items-center gap-2">
            {index > 0 ? <span aria-hidden="true">/</span> : null}
            {item.href ? (
              <Link
                href={item.href}
                className={`inline-flex min-h-11 items-center text-[var(--gc-accent)] underline-offset-4 hover:underline ${
                  item.href === "/" ? "min-w-11 px-3" : ""
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="py-3 font-semibold text-[var(--gc-brown-deep)]">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function StageBadge({ stage }: { stage: StageInfo }) {
  return (
    <Link
      data-pagefind-ignore=""
      href={`/knowledge/stage/${stage.id}`}
      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--gc-line)] bg-white/70 px-4 text-xs font-semibold tracking-[0.14em] text-[var(--gc-accent)] uppercase no-underline hover:border-[var(--gc-gold)]"
    >
      {stage.label}
      <span aria-hidden="true">·</span>
      <span className="font-normal tracking-normal text-[var(--gc-brown-soft)] normal-case">{stage.ages}</span>
    </Link>
  );
}

export function ReviewedLine({ reviewed, minutes }: { reviewed: string; minutes: number }) {
  return (
    <p className="mt-4 text-sm text-[var(--gc-brown-soft)]">
      Last reviewed <time dateTime={reviewed}>{formatIsoDate(reviewed)}</time>
      <span aria-hidden="true"> · </span>
      <span className="sr-only">. </span>
      {minutes} min read
    </p>
  );
}

export async function EntryBody({
  sections,
  afterSection,
  afterHeading,
}: {
  sections: Section[];
  afterSection?: Readonly<Record<string, ReactNode>>;
  afterHeading?: Readonly<Record<string, ReactNode>>;
}) {
  const signedIn = Boolean((await getSession()).userId);
  return (
    <div className="mt-10 space-y-10">
      {sections.map((section) => (
        <section key={section.heading}>
          <h2 className="text-2xl text-[var(--gc-brown-deep)] sm:text-3xl">{section.heading}</h2>
          {afterHeading?.[section.heading] ?? null}
          {section.paragraphs.map((paragraph, index) => (
            <p key={index} className="mt-4 text-lg leading-8 text-[var(--gc-brown-deep)]">
              {paragraph}
            </p>
          ))}
          {section.bullets ? (
            <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-8 text-[var(--gc-brown-deep)] marker:text-[var(--gc-gold)]">
              {section.bullets.map((bullet, index) => (
                <li key={index}>{bullet}</li>
              ))}
            </ul>
          ) : null}
          {section.links?.map((link) => (
            <p key={link.href} className="mt-4">
              <Link
                href={signedIn && link.href === "/signup" ? "/dashboard" : link.href}
                className="font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4"
              >
                {signedIn && link.href === "/signup" ? "Your Chronicles" : link.label}
              </Link>
            </p>
          ))}
          {afterSection?.[section.heading]}
        </section>
      ))}
    </div>
  );
}

export function VetNote({ subject }: { subject: "article" | "chapter" }) {
  return (
    <aside
      aria-labelledby="vet-note-heading"
      className="mt-12 rounded-2xl border border-[var(--gc-accent)] bg-white/75 p-6 sm:p-8"
    >
      <h2 id="vet-note-heading" className="text-2xl">
        Talk to your vet
      </h2>
      <p className="mt-3 leading-7 text-[var(--gc-brown-deep)]">
        This {subject} is general information, not veterinary advice. Your veterinarian knows your dog, their history, and
        their health, and is the right person to ask about anything that concerns you. If something seems wrong, call your vet.
      </p>
    </aside>
  );
}

export function SiteLinks({ links }: { links: SiteLink[] }) {
  return (
    <section aria-labelledby="site-links-heading" className="mt-12">
      <h2 id="site-links-heading" className="text-2xl">
        Elsewhere on Golden Chronicle
      </h2>
      <ul className="mt-4 grid gap-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="block rounded-2xl border border-[var(--gc-line)] bg-white/70 p-5 text-inherit no-underline hover:border-[var(--gc-gold)]"
            >
              <span className="block font-serif text-xl text-[var(--gc-accent)]">{link.label}</span>
              <span className="mt-1 block text-sm leading-6 text-[var(--gc-brown-soft)]">{link.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function FaqList({ faqs }: { faqs: { question: string; answer: string }[] }) {
  if (faqs.length === 0) return null;

  return (
    <section aria-labelledby="faq-heading" className="mt-12">
      <h2 id="faq-heading" className="text-2xl">
        Frequently asked questions
      </h2>
      <dl className="mt-4 space-y-6">
        {faqs.map((faq) => (
          <div key={faq.question}>
            <dt className="font-serif text-xl text-[var(--gc-brown-deep)]">{faq.question}</dt>
            <dd className="mt-2 text-lg leading-8 text-[var(--gc-brown-deep)]">{faq.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function SourceList({ sources }: { sources: Source[] }) {
  if (sources.length === 0) return null;

  return (
    <section aria-labelledby="sources-heading" className="mt-12">
      <h2 id="sources-heading" className="text-2xl">
        Sources
      </h2>
      <ul className="mt-4 space-y-4">
        {sources.map((source) => (
          <li key={source.url} className="leading-7">
            <a
              href={source.url}
              rel="noopener"
              className="font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4"
            >
              {source.title}
            </a>
            <span className="block text-sm text-[var(--gc-brown-soft)]">
              {source.publisher} · {new URL(source.url).hostname.replace(/^www\./, "")}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export type CardItem = { href: string; title: string; summary: string; meta: string };

/** 16:9 editorial hero photo shown directly below a post's header. */
export function ArticleHero({ image, className = "mt-8" }: { image: HeroImage; className?: string }) {
  return (
    <figure className={`${className} w-full max-w-3xl`} data-pagefind-ignore="">
      <div className="overflow-hidden rounded-2xl border border-[var(--gc-line)] bg-white/70">
        <Image
          src={image.src}
          alt={image.alt}
          width={1200}
          height={675}
          priority
          sizes="(max-width: 639px) calc(100vw - 2rem), (max-width: 831px) calc(100vw - 4rem), 768px"
          className="block aspect-[16/9] h-auto w-full object-cover"
        />
      </div>
      {image.caption ? (
        <figcaption className="mt-2.5 text-sm leading-6 text-[var(--gc-brown-soft)] italic">{image.caption}</figcaption>
      ) : null}
    </figure>
  );
}

export function HistoryFigure({ image }: { image: HistoryImage }) {
  return (
    <figure className="mt-10">
      <div className="overflow-hidden rounded-2xl border border-[var(--gc-line)] bg-white/70">
        {/* Local public-domain historical image; a plain <img> keeps it off the image optimizer. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          decoding="async"
          className="mx-auto block h-auto w-full max-w-md"
        />
      </div>
      <figcaption className="mt-3 text-sm leading-6 text-[var(--gc-brown-soft)]">
        <span className="block text-[var(--gc-brown-deep)]">{image.credit}</span>
        <span className="block">
          Source:{" "}
          <a
            href={image.sourceUrl}
            rel="noopener"
            className="font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4"
          >
            {image.sourceLabel}
          </a>
          . {image.license}.
        </span>
      </figcaption>
    </figure>
  );
}

export function EntryCards({ items }: { items: CardItem[] }) {
  return (
    <ul className="mt-6 grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="flex h-full flex-col rounded-2xl border border-[var(--gc-line)] bg-white/70 p-6 text-inherit no-underline shadow-[0_4px_20px_rgba(59,42,26,0.06)] transition-colors hover:border-[var(--gc-gold)]"
          >
            <h3 className="text-xl text-[var(--gc-brown-deep)]">{item.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-[var(--gc-brown-soft)]">{item.summary}</p>
            <p className="mt-4 text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">{item.meta}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export async function ChronicleCta({
  title = "Start a Chronicle",
  action = "Start a Chronicle",
  children,
}: {
  title?: string;
  action?: string;
  children: ReactNode;
}) {
  const signedIn = Boolean((await getSession()).userId);
  return (
    <aside
      aria-labelledby="chronicle-cta-heading"
      className="mt-14 rounded-2xl border-2 border-[rgba(217,164,65,0.3)] bg-gradient-to-br from-[rgba(217,164,65,0.12)] to-[rgba(252,247,238,0.6)] px-6 py-10 text-center shadow-[0_4px_20px_rgba(59,42,26,0.08)] sm:px-10 print:hidden"
    >
      <p className={kickerClass}>The Golden Registry</p>
      <h2 id="chronicle-cta-heading" className="mt-3 text-3xl text-[var(--gc-brown-deep)]">
        {signedIn ? "Your Chronicles" : title}
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-[var(--gc-brown-soft)]">{children}</p>
      <p className="mt-6">
        <Link href={signedIn ? "/dashboard" : "/signup"} className={`${buttonClass} no-underline`}>
          {signedIn ? "Your Chronicles" : action}
        </Link>
      </p>
    </aside>
  );
}

export function ArticleJsonLd({
  title,
  description,
  path,
  reviewed,
  published,
  image,
}: {
  title: string;
  description: string;
  path: string;
  reviewed: string;
  published?: string;
  image?: string;
}) {
  return <JsonLd data={articleLd({ title, description, path, reviewed, published, image })} />;
}
