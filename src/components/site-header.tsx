"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { BrandSeal } from "@/components/brand-seal";
import { SearchButton, SiteSearch } from "@/components/site-search";
import { allOf, chronicleNav, featureNavLinks, mobilePolicyLinks, primaryNav, type NavGroup, type NavSection } from "@/content/nav-data";

const searchDialogId = "site-search-dialog";
const mobileMenuId = "site-mobile-menu";

function pathIsCurrent(pathname: string, href: string) {
  const path = href.split("#")[0] ?? href;
  if (!path || path === "/") return pathname === "/";
  return pathname === path || pathname.startsWith(`${path}/`);
}

function sectionIsCurrent(pathname: string, section: NavSection) {
  if (pathIsCurrent(pathname, section.href)) return true;
  return section.groups.some((group) => pathIsCurrent(pathname, group.href) || group.links.some((link) => pathIsCurrent(pathname, link.href)));
}

function barClass(current: boolean) {
  return `inline-flex min-h-11 items-center gap-1 whitespace-nowrap rounded-full px-1 text-[0.8125rem] underline-offset-[0.7rem] ${
    current
      ? "font-semibold text-[var(--gc-brown-deep)] underline decoration-[var(--gc-gold)] decoration-2"
      : "font-medium text-[var(--gc-accent)] hover:bg-white/75 hover:text-[var(--gc-brown-deep)]"
  }`;
}

const menuLinkClass =
  "flex min-h-11 items-center rounded-xl px-3 text-sm text-[var(--gc-accent)] no-underline hover:bg-white/80 aria-[current=page]:bg-white aria-[current=page]:font-semibold aria-[current=page]:text-[var(--gc-brown-deep)]";

function Chevron({ open }: { open: boolean }) {
  return (
    <span className={`inline-flex transition-transform ${open ? "rotate-180" : ""}`}>
      <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3">
        <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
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

function GoldDot() {
  return <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-[var(--gc-gold)]" />;
}

function GroupColumn({ group, pathname, onNavigate }: { group: NavGroup; pathname: string; onNavigate: () => void }) {
  const labelId = useId();
  const featured = group.links.filter((link) => link.href !== group.href);
  return (
    <div className="min-w-0">
      <h3 id={labelId} className="px-3">
        <Link href={group.href} onClick={onNavigate} className="inline-flex min-h-11 items-center font-serif text-base text-[var(--gc-brown-deep)] no-underline hover:underline">
          {group.label}
        </Link>
      </h3>
      <ul aria-labelledby={labelId}>
        {featured.map((link) => {
          const current = pathname === (link.href.split("#")[0] ?? link.href);
          return (
            <li key={link.href}>
              <Link href={link.href} aria-current={current ? "page" : undefined} onClick={onNavigate} className={menuLinkClass}>
                {link.label}
              </Link>
            </li>
          );
        })}
        {group.allLabel === null ? null : (
          <li>
            <Link href={group.href} onClick={onNavigate} className={`${menuLinkClass} font-semibold`}>
              {group.allLabel ?? allOf(group.label)}
            </Link>
          </li>
        )}
      </ul>
    </div>
  );
}

function MegaMenu({ section, pathname, onNavigate }: { section: NavSection; pathname: string; onNavigate: () => void }) {
  const columns = section.groups.length;
  return (
    <div className="overflow-x-hidden rounded-2xl border border-[var(--gc-line)] bg-[var(--gc-surface)] p-4 shadow-[0_18px_40px_rgba(59,42,26,0.12)]">
      <div
        className="grid gap-4"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {section.groups.map((group) => (
          <GroupColumn key={group.id} group={group} pathname={pathname} onNavigate={onNavigate} />
        ))}
      </div>
      <p className="mt-2 flex flex-wrap gap-x-4 border-t border-[var(--gc-line)] px-3 pt-2">
        <Link href={section.href} onClick={onNavigate} className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--gc-accent)] no-underline hover:underline">
          {section.hubLabel ?? `All ${section.label}`}
        </Link>
        <Link href="/library" onClick={onNavigate} className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--gc-accent)] no-underline hover:underline">
          All guides A–Z
        </Link>
      </p>
    </div>
  );
}

export function SiteHeader({ signedIn, guideCount }: { signedIn: boolean; guideCount: number }) {
  const pathname = usePathname();
  const sections = [...primaryNav, chronicleNav(signedIn)];
  const phoneSections = primaryNav;
  const [desktop, setDesktop] = useState<{ id: string; path: string } | null>(null);
  const [mobilePath, setMobilePath] = useState<string | null>(null);
  const [phone, setPhone] = useState<{ id: string; path: string } | null>(null);
  const [searchPath, setSearchPath] = useState<string | null>(null);
  const desktopOpen = desktop?.path === pathname ? desktop.id : null;
  const mobileOpen = mobilePath === pathname;
  const phoneGroup = phone?.path === pathname ? phone.id : null;
  const searchOpen = searchPath === pathname;
  const headerRef = useRef<HTMLElement>(null);
  const desktopButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const mobileButtonRef = useRef<HTMLButtonElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const deskHref = signedIn ? "/dashboard" : "/login";
  const deskLabel = signedIn ? "Your Chronicles" : "Sign in";
  const startHref = signedIn ? "/dashboard/chronicles/new" : "/signup";
  const accountCurrent = pathname.startsWith("/dashboard") || pathname === "/login" || pathname === "/signup";

  const scrollLock = useRef<number | null>(null);
  useEffect(() => {
    const locked = mobileOpen || searchOpen;
    const body = document.body;
    const html = document.documentElement;
    if (locked) {
      if (scrollLock.current !== null) return;
      const scrollY = window.scrollY;
      scrollLock.current = scrollY;
      body.style.position = "fixed";
      body.style.top = `-${scrollY}px`;
      body.style.left = "0";
      body.style.right = "0";
      body.style.width = "100%";
      html.style.overflow = "hidden";
      return;
    }
    if (scrollLock.current === null) return;
    const scrollY = scrollLock.current;
    scrollLock.current = null;
    body.style.position = "";
    body.style.top = "";
    body.style.left = "";
    body.style.right = "";
    body.style.width = "";
    html.style.overflow = "";
    const previousScrollBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo(0, scrollY);
    html.style.scrollBehavior = previousScrollBehavior;
  }, [mobileOpen, searchOpen]);

  useEffect(() => {
    if (!desktopOpen && !mobileOpen) return;

    function closeOnPointer(event: PointerEvent) {
      if (!(event.target instanceof Node)) return;
      if (desktopOpen && !headerRef.current?.contains(event.target)) setDesktop(null);
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (searchOpen) return;
      if (desktopOpen) {
        const button = desktopButtonRefs.current[desktopOpen];
        setDesktop(null);
        button?.focus();
      }
      if (mobileOpen) {
        setMobilePath(null);
        mobileButtonRef.current?.focus();
      }
    }

    function closeDesktopOnFocusOut(event: FocusEvent) {
      if (!desktopOpen) return;
      if (!(event.relatedTarget instanceof Node)) return;
      if (!headerRef.current?.contains(event.relatedTarget)) setDesktop(null);
    }

    document.addEventListener("pointerdown", closeOnPointer);
    document.addEventListener("keydown", closeOnEscape);
    const header = headerRef.current;
    header?.addEventListener("focusout", closeDesktopOnFocusOut);
    return () => {
      document.removeEventListener("pointerdown", closeOnPointer);
      document.removeEventListener("keydown", closeOnEscape);
      header?.removeEventListener("focusout", closeDesktopOnFocusOut);
    };
  }, [desktopOpen, mobileOpen, searchOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const panel = mobilePanelRef.current;
    panel?.querySelector<HTMLButtonElement>("[data-menu-close]")?.focus();

    function trap(event: KeyboardEvent) {
      if (event.key !== "Tab" || !panel) return;
      const items = [...panel.querySelectorAll<HTMLElement>("a[href], button, input")];
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", trap);
    return () => document.removeEventListener("keydown", trap);
  }, [mobileOpen]);

  function onDesktopKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>, section: NavSection, index: number) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setDesktop({ id: section.id, path: pathname });
      requestAnimationFrame(() => {
        headerRef.current?.querySelector<HTMLElement>(`#desktop-menu-${section.id} a`)?.focus();
      });
    }
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const next = event.key === "ArrowRight" ? index + 1 : index - 1;
      const target = sections[next];
      if (target) desktopButtonRefs.current[target.id]?.focus();
    }
  }

  const closeDesktop = () => setDesktop(null);
  const closeMobile = () => setMobilePath(null);

  return (
    <header ref={headerRef} data-pagefind-ignore="" className="sticky top-0 z-40 h-16 border-b border-[var(--gc-line)] bg-[rgba(252,247,238,0.98)] print:hidden">
      <div className="relative mx-auto h-full max-w-6xl px-4 sm:px-8">
        <div className="flex h-full flex-nowrap items-center gap-2 xl:gap-2" inert={mobileOpen ? true : undefined}>
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className="flex shrink-0 items-center gap-2 text-[var(--gc-brown-deep)] no-underline"
          >
            <BrandSeal size="bar" />
            <span className="font-serif text-lg leading-none whitespace-nowrap">Golden Chronicle</span>
          </Link>

          <nav aria-label="Primary" className="ml-auto hidden xl:block">
            <ul className="flex flex-nowrap items-center">
              {sections.map((section, index) => {
                const open = desktopOpen === section.id;
                const current = sectionIsCurrent(pathname, section);
                const menuId = `desktop-menu-${section.id}`;
                return (
                  <li key={section.id}>
                    <button
                      ref={(node) => {
                        desktopButtonRefs.current[section.id] = node;
                      }}
                      type="button"
                      aria-expanded={open}
                      aria-controls={menuId}
                      aria-haspopup="true"
                      onClick={() => setDesktop(open ? null : { id: section.id, path: pathname })}
                      onKeyDown={(event) => onDesktopKeyDown(event, section, index)}
                      className={`${barClass(current)} cursor-pointer ${open ? "bg-white/80" : ""}`}
                    >
                      {section.gold ? <GoldDot /> : null}
                      {section.barLabel ?? section.label}
                      <Chevron open={open} />
                    </button>
                  </li>
                );
              })}
              {featureNavLinks.map((link) => {
                const current = pathIsCurrent(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link href={link.href} aria-current={current ? "page" : undefined} onClick={closeDesktop} className={`${barClass(current)} no-underline`}>
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-1 xl:ml-0">
            <SearchButton open={searchOpen} controls={searchDialogId} onClick={() => setSearchPath(searchOpen ? null : pathname)} />
            <Link
              href={deskHref}
              aria-current={accountCurrent ? "page" : undefined}
              className="hidden min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[var(--gc-accent)] px-3.5 text-sm font-semibold text-[var(--gc-surface)] no-underline xl:inline-flex"
            >
              {deskLabel}
            </Link>
            <button
              ref={mobileButtonRef}
              type="button"
              aria-expanded={mobileOpen}
              aria-controls={mobileMenuId}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobilePath(mobileOpen ? null : pathname)}
              className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--gc-accent)] hover:bg-white/75 xl:hidden"
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {desktopOpen ? (
          <div id={`desktop-menu-${desktopOpen}`} className="absolute top-[calc(100%+1px)] right-0 left-0 z-40 hidden pb-4 xl:block">
            {sections
              .filter((section) => section.id === desktopOpen)
              .map((section) => (
                <MegaMenu key={section.id} section={section} pathname={pathname} onNavigate={closeDesktop} />
              ))}
          </div>
        ) : null}
      </div>

      {mobileOpen ? (
        <div
          id={mobileMenuId}
          ref={mobilePanelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-40 overflow-x-hidden overflow-y-auto bg-[var(--gc-surface)] xl:hidden"
        >
          <div className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col px-4 py-2 sm:px-8">
            <div className="sticky top-0 z-10 -mx-4 flex items-center gap-2 bg-[var(--gc-surface)] px-4 py-2 sm:-mx-8 sm:px-8">
              <Link href="/" onClick={closeMobile} className="flex min-h-11 items-center gap-3 text-[var(--gc-brown-deep)] no-underline">
                <BrandSeal />
                <span className="font-serif text-lg leading-none">Golden Chronicle</span>
              </Link>
              <button
                type="button"
                onClick={closeMobile}
                data-menu-close=""
                aria-label="Close menu"
                className="ml-auto inline-flex size-11 items-center justify-center rounded-full text-[var(--gc-accent)]"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="mt-2">
              <SiteSearch variant="inline" guideCount={guideCount} onClose={closeMobile} />
            </div>

            <nav aria-label="Featured" className="mt-3 grid grid-cols-2 gap-2">
              {featureNavLinks.map((link) => {
                const current = pathIsCurrent(pathname, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMobile}
                    aria-current={current ? "page" : undefined}
                    className={`flex min-h-12 items-center justify-center gap-2 rounded-2xl border px-3 text-center font-serif text-base leading-tight no-underline ${
                      current
                        ? "border-[var(--gc-gold)] bg-[rgba(217,164,65,0.22)] text-[var(--gc-brown-deep)]"
                        : "border-[var(--gc-gold)] bg-[rgba(217,164,65,0.12)] text-[var(--gc-brown-deep)] hover:bg-[rgba(217,164,65,0.22)]"
                    }`}
                  >
                    {link.href === "/care-guide" ? (
                      <Image
                        src="/images/golden-care-guide-avatar.jpg"
                        alt=""
                        width={32}
                        height={32}
                        className="size-8 shrink-0 rounded-full border-2 border-[var(--gc-gold)] object-cover"
                      />
                    ) : (
                      <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-[#1f3d2e] text-[var(--gc-gold-soft)]">
                        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1.5-3.5-6-3.5-6-1 0 1.5 3 1 6 1Zm0 0c1.5-3.5 6-3.5 6-1 0 1.5-3 1-6 1Z" />
                        </svg>
                      </span>
                    )}
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-2">
              {phoneSections.map((section) => {
                const open = phoneGroup === section.id;
                const panelId = `phone-section-${section.id}`;
                return (
                  <div key={section.id} className="border-b border-[var(--gc-line)]">
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setPhone(open ? null : { id: section.id, path: pathname })}
                      className="flex min-h-11 w-full items-center justify-between gap-3 text-left font-serif text-lg text-[var(--gc-brown-deep)]"
                    >
                      {section.label}
                      <Chevron open={open} />
                    </button>
                    {open ? (
                      <div id={panelId} className="pb-2">
                        {section.hubLabel ? (
                          <Link href={section.href} onClick={closeMobile} className={`${menuLinkClass} font-semibold`}>
                            {section.hubLabel}
                          </Link>
                        ) : null}
                        {section.groups.map((group) => (
                          <div key={group.id}>
                            <p className="px-1 pt-2 text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
                              {group.label}
                            </p>
                            <ul>
                              {group.links.map((link) => (
                                <li key={link.href}>
                                  <Link href={link.href} onClick={closeMobile} className={menuLinkClass}>
                                    {link.label}
                                  </Link>
                                </li>
                              ))}
                              {group.allLabel === null ? null : (
                                <li>
                                  <Link href={group.href} onClick={closeMobile} className={`${menuLinkClass} font-semibold`}>
                                    {group.allLabel ?? allOf(group.label)}
                                  </Link>
                                </li>
                              )}
                            </ul>
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <Link href="/library" onClick={closeMobile} className={`${menuLinkClass} font-semibold`}>
              All guides A–Z
            </Link>

            <div className="mt-2 rounded-2xl border border-[var(--gc-gold)] bg-[rgba(217,164,65,0.16)] p-3">
              <Link href="/registry" onClick={closeMobile} className="flex min-h-11 items-center gap-2 font-serif text-lg text-[var(--gc-brown-deep)] no-underline">
                <GoldDot />
                Chronicles & Memory Book
              </Link>
              <div className={signedIn ? "grid grid-cols-1 gap-2" : "grid grid-cols-2 gap-2"}>
                {signedIn ? null : (
                  <Link
                    href={startHref}
                    onClick={closeMobile}
                    className="inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--gc-accent)] px-3 text-center text-sm font-semibold text-[var(--gc-surface)] no-underline"
                  >
                    Create your Chronicle
                  </Link>
                )}
                <Link
                  href="/memory-book"
                  onClick={closeMobile}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--gc-accent)] px-3 text-center text-sm font-semibold text-[var(--gc-accent)] no-underline"
                >
                  Memory Book
                </Link>
              </div>
              {signedIn ? null : <p className="mt-2 text-center text-xs font-semibold text-[var(--gc-brown-deep)]">Free Chronicle</p>}
            </div>

            <Link
              href={deskHref}
              onClick={closeMobile}
              aria-current={accountCurrent ? "page" : undefined}
              className="mt-2 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[var(--gc-accent)] px-4 text-sm font-semibold text-[var(--gc-surface)] no-underline"
            >
              {deskLabel}
            </Link>

            <ul className="mt-1 flex flex-wrap gap-x-4">
              {mobilePolicyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} onClick={closeMobile} className="inline-flex min-h-11 min-w-11 items-center px-3 text-sm text-[var(--gc-brown-soft)] no-underline hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      <div id={searchDialogId}>
        <SiteSearch variant="dialog" guideCount={guideCount} open={searchOpen} onClose={() => setSearchPath(null)} />
      </div>
    </header>
  );
}
