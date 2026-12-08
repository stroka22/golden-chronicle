"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { BrandSeal } from "@/components/brand-seal";

type NavLink = { href: string; label: string; note?: string };

type MenuName = "more" | "mobile";

const primaryLinks: NavLink[] = [
  { href: "/library", label: "Library" },
  { href: "/training", label: "Training" },
  { href: "/puppy-guide", label: "Puppy Guide" },
  { href: "/leo", label: "Leo" },
  { href: "/registry", label: "Chronicles" },
  { href: "/about", label: "About" },
];

const exploreLinks: NavLink[] = [
  { href: "/history", label: "History" },
  { href: "/golden-retriever-rescues", label: "Golden rescues" },
  { href: "/golden-retriever-breeders", label: "Finding a breeder" },
  { href: "/tools", label: "Tools" },
  { href: "/tools/pet-insurance", label: "Pet insurance guide" },
  { href: "/games", label: "Games" },
  { href: "/most-followed-golden-retrievers", label: "Most-followed Goldens" },
];

const comingSoonLinks: NavLink[] = [
  { href: "/gear", label: "Golden Gear", note: "Coming soon" },
  { href: "/events", label: "Events", note: "Coming soon" },
];

const houseLinks: NavLink[] = [
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/affiliate-disclosure", label: "Affiliate Disclosure" },
];

const moreGroups: { title: string; links: NavLink[] }[] = [
  { title: "Explore", links: exploreLinks },
  { title: "Coming soon", links: comingSoonLinks },
  { title: "Contact & policies", links: houseLinks },
];

const moreMenuId = "site-more-menu";
const mobileMenuId = "site-mobile-menu";

function isCurrentSection(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function linkIsCurrent(pathname: string, links: NavLink[]) {
  return links.some((link) => isCurrentSection(pathname, link.href));
}

function barLinkClass(current: boolean) {
  return `inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-sm underline-offset-[0.7rem] ${
    current
      ? "font-semibold text-[var(--gc-brown-deep)] underline decoration-[var(--gc-gold)] decoration-2"
      : "font-medium text-[var(--gc-accent)] hover:bg-white/75 hover:text-[var(--gc-brown-deep)]"
  }`;
}

const menuLinkClass =
  "flex min-h-11 items-center justify-between gap-4 rounded-xl px-3 text-sm text-[var(--gc-accent)] no-underline hover:bg-white/80 aria-[current=page]:bg-white aria-[current=page]:font-semibold aria-[current=page]:text-[var(--gc-brown-deep)]";

function Chevron({ open }: { open: boolean }) {
  return (
    <span className={`inline-flex transition-transform ${open ? "rotate-180" : ""}`}>
      <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3">
        <path
          d="M2.5 4.5 6 8l3.5-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function MenuIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6">
      <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6">
      <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function MenuGroup({
  title,
  links,
  pathname,
  onNavigate,
}: {
  title: string;
  links: NavLink[];
  pathname: string;
  onNavigate: () => void;
}) {
  const labelId = useId();
  return (
    <div>
      <p id={labelId} className="px-3 pt-3 pb-1 font-serif text-sm text-[var(--gc-brown-soft)]">
        {title}
      </p>
      <ul aria-labelledby={labelId}>
        {links.map((link) => {
          const current = isCurrentSection(pathname, link.href);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={current ? "page" : undefined}
                onClick={onNavigate}
                className={menuLinkClass}
              >
                {link.label}
                {link.note ? <span className="text-xs font-normal text-[var(--gc-brown-soft)]">{link.note}</span> : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function AccountLink({
  href,
  label,
  current,
  className,
  onNavigate,
}: {
  href: string;
  label: string;
  current: boolean;
  className: string;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      onClick={onNavigate}
      className={`min-h-11 items-center justify-center whitespace-nowrap rounded-full bg-[var(--gc-accent)] px-4 text-sm font-semibold text-[var(--gc-surface)] no-underline ${className}`}
    >
      {label}
    </Link>
  );
}

export function SiteHeader({ signedIn }: { signedIn: boolean }) {
  const pathname = usePathname();
  // Remembering the path the menu was opened on closes it after any navigation, with no effect needed.
  const [opened, setOpened] = useState<{ menu: MenuName; path: string } | null>(null);
  const moreOpen = opened?.menu === "more" && opened.path === pathname;
  const mobileOpen = opened?.menu === "mobile" && opened.path === pathname;
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);
  const deskHref = signedIn ? "/dashboard" : "/login";
  const deskLabel = signedIn ? "Your Chronicles" : "Sign in";
  const accountCurrent = pathname.startsWith("/dashboard") || pathname === "/login";
  const inMore = moreGroups.some((group) => linkIsCurrent(pathname, group.links));

  useEffect(() => {
    if (!moreOpen && !mobileOpen) return;

    function closeOnOutsidePointer(event: PointerEvent) {
      if (!(event.target instanceof Node)) return;
      if (moreOpen && !navRef.current?.contains(event.target)) setOpened(null);
      if (mobileOpen && !headerRef.current?.contains(event.target)) setOpened(null);
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      const button = moreOpen ? moreButtonRef.current : mobileButtonRef.current;
      setOpened(null);
      button?.focus();
    }

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [moreOpen, mobileOpen]);

  function toggle(menu: MenuName) {
    setOpened((current) => (current?.menu === menu && current.path === pathname ? null : { menu, path: pathname }));
  }

  const close = () => setOpened(null);

  return (
    <header
      ref={headerRef}
      className="relative z-30 border-b border-[var(--gc-line)] bg-[rgba(252,247,238,0.94)] print:hidden"
    >
      <div className="mx-auto flex max-w-5xl flex-nowrap items-center gap-4 px-4 py-3 sm:px-8 lg:gap-8">
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="flex shrink-0 items-center gap-3 text-[var(--gc-brown-deep)] no-underline"
        >
          <BrandSeal />
          <span className="font-serif text-lg leading-none whitespace-nowrap">Golden Chronicle</span>
        </Link>

        <nav ref={navRef} aria-label="Primary" className="relative ml-auto hidden lg:block">
          <ul className="flex flex-nowrap items-center gap-1">
            {primaryLinks.map((link) => {
              const current = isCurrentSection(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={current ? "page" : undefined}
                    onClick={close}
                    className={barLinkClass(current)}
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
                onClick={() => toggle("more")}
                className={`${barLinkClass(inMore)} cursor-pointer ${moreOpen ? "bg-white/80" : ""}`}
              >
                More
                <Chevron open={moreOpen} />
              </button>
            </li>
          </ul>

          <div
            id={moreMenuId}
            hidden={!moreOpen}
            className="absolute top-full right-0 z-40 mt-3 w-80 rounded-2xl border border-[var(--gc-line)] bg-[var(--gc-surface)] p-2 shadow-[0_18px_40px_rgba(59,42,26,0.12)]"
          >
            {moreGroups.map((group) => (
              <MenuGroup key={group.title} title={group.title} links={group.links} pathname={pathname} onNavigate={close} />
            ))}
          </div>
        </nav>

        <AccountLink
          href={deskHref}
          label={deskLabel}
          current={accountCurrent}
          className="hidden shrink-0 lg:inline-flex"
        />

        <button
          ref={mobileButtonRef}
          type="button"
          aria-expanded={mobileOpen}
          aria-controls={mobileMenuId}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => toggle("mobile")}
          className={`ml-auto inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--gc-accent)] hover:bg-white/75 lg:hidden ${mobileOpen ? "bg-white/80" : ""}`}
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <div id={mobileMenuId} hidden={!mobileOpen} className="border-t border-[var(--gc-line)] bg-[var(--gc-surface)] lg:hidden">
        <nav aria-label="Mobile" className="mx-auto max-w-5xl px-4 py-4 sm:px-8">
          <AccountLink
            href={deskHref}
            label={deskLabel}
            current={accountCurrent}
            onNavigate={close}
            className="mb-4 flex w-full"
          />
          <ul>
            {primaryLinks.map((link) => {
              const current = isCurrentSection(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={current ? "page" : undefined}
                    onClick={close}
                    className={menuLinkClass}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          {moreGroups.map((group) => (
            <MenuGroup key={group.title} title={group.title} links={group.links} pathname={pathname} onNavigate={close} />
          ))}
        </nav>
      </div>
    </header>
  );
}
