"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandSeal } from "@/components/brand-seal";

const links = [
  { href: "/registry", label: "The Registry" },
];

export function SiteHeader({ signedIn }: { signedIn: boolean }) {
  const pathname = usePathname();
  const deskHref = signedIn ? "/dashboard" : "/login";
  const deskLabel = signedIn ? "Your Chronicles" : "Sign in";

  return (
    <header className="border-b border-[var(--gc-line)] bg-[rgba(252,247,238,0.86)]">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <Link href="/" className="flex items-center gap-3 text-[var(--gc-brown-deep)] no-underline">
          <BrandSeal />
          <span className="font-serif text-lg leading-tight">Golden Chronicle</span>
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-4 text-sm font-semibold">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className="text-[var(--gc-accent)] underline-offset-4 hover:underline"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={deskHref}
            aria-current={pathname.startsWith("/dashboard") || pathname === "/login" ? "page" : undefined}
            className="inline-flex min-h-11 items-center rounded-full bg-[var(--gc-accent)] px-4 text-[var(--gc-surface)] no-underline"
          >
            {deskLabel}
          </Link>
        </nav>
      </div>
    </header>
  );
}
