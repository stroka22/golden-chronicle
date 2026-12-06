"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandSeal } from "@/components/brand-seal";

type NavLink = { href: string; label: string };

const primaryLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/library", label: "Library" },
  { href: "/puppy-guide", label: "Puppy Guide" },
  { href: "/leo", label: "Leo’s Corner" },
  { href: "/registry", label: "Chronicles" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const comingSoonLinks: NavLink[] = [
  { href: "/history", label: "History" },
  { href: "/tools", label: "Tools" },
  { href: "/games", label: "Games" },
  { href: "/directory", label: "Breeders & Rescues" },
  { href: "/gear", label: "Golden Gear" },
  { href: "/events", label: "Events" },
];

const moreMenuId = "site-more-menu";

function isCurrentSection(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function navItemClass(current: boolean) {
  return `inline-flex min-h-11 items-center px-3 underline-offset-8 ${
    current
      ? "text-[var(--gc-brown-deep)] underline decoration-[var(--gc-gold)] decoration-2"
      : "text-[var(--gc-accent)] hover:underline"
  }`;
}

export function SiteHeader({ signedIn }: { signedIn: boolean }) {
  const pathname = usePathname();
  // Remembering the path the menu was opened on closes it after any navigation, with no effect needed.
  const [moreOpenedOn, setMoreOpenedOn] = useState<string | null>(null);
  const moreOpen = moreOpenedOn === pathname;
  const navRef = useRef<HTMLElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const deskHref = signedIn ? "/dashboard" : "/login";
  const deskLabel = signedIn ? "Your Chronicles" : "Sign in";
  const inComingSoon = comingSoonLinks.some((link) => isCurrentSection(pathname, link.href));

  useEffect(() => {
    if (!moreOpen) return;

    function closeOnOutsidePointer(event: PointerEvent) {
      if (event.target instanceof Node && navRef.current?.contains(event.target)) return;
      setMoreOpenedOn(null);
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMoreOpenedOn(null);
      moreButtonRef.current?.focus();
    }

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [moreOpen]);

  const closeMore = () => setMoreOpenedOn(null);

  return (
    <header className="border-b border-[var(--gc-line)] bg-[rgba(252,247,238,0.86)] print:hidden">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-8 lg:flex-nowrap">
        <Link href="/" className="flex items-center gap-3 text-[var(--gc-brown-deep)] no-underline">
          <BrandSeal />
          <span className="font-serif text-lg leading-tight">Golden Chronicle</span>
        </Link>

        <nav
          ref={navRef}
          aria-label="Primary"
          className="relative order-last w-full text-sm font-semibold lg:order-none lg:ml-auto lg:w-auto"
        >
          <ul className="-mx-3 flex flex-wrap items-center">
            {primaryLinks.map((link) => {
              const current = isCurrentSection(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={current ? "page" : undefined}
                    onClick={closeMore}
                    className={navItemClass(current)}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <button
                ref={moreButtonRef}
                type="button"
                aria-expanded={moreOpen}
                aria-controls={moreMenuId}
                onClick={() => setMoreOpenedOn(moreOpen ? null : pathname)}
                className={`${navItemClass(inComingSoon)} cursor-pointer gap-1.5`}
              >
                More
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 12"
                  className={`size-3 transition-transform ${moreOpen ? "rotate-180" : ""}`}
                >
                  <path
                    d="M2.5 4.5 6 8l3.5-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </li>
          </ul>

          <div
            id={moreMenuId}
            hidden={!moreOpen}
            className="absolute inset-x-0 top-full z-40 mt-2 rounded-2xl border border-[var(--gc-line)] bg-[var(--gc-surface)] p-2 shadow-[0_12px_32px_rgba(59,42,26,0.14)] lg:left-auto lg:w-72"
          >
            <ul>
              {comingSoonLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isCurrentSection(pathname, link.href) ? "page" : undefined}
                    onClick={closeMore}
                    className="flex min-h-11 items-center justify-between gap-3 rounded-xl px-3 text-[var(--gc-accent)] no-underline hover:bg-white/80 aria-[current=page]:bg-white/80"
                  >
                    {link.label}
                    {link.href === "/directory" || link.href === "/gear" || link.href === "/events" ? (
                      <span className="text-xs font-normal text-[var(--gc-brown-soft)]">Coming soon</span>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <Link
          href={deskHref}
          aria-current={pathname.startsWith("/dashboard") || pathname === "/login" ? "page" : undefined}
          className="inline-flex min-h-11 items-center rounded-full bg-[var(--gc-accent)] px-4 text-sm font-semibold text-[var(--gc-surface)] no-underline"
        >
          {deskLabel}
        </Link>
      </div>
    </header>
  );
}
