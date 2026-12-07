import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

const links = [
  { href: "/", label: "Home" },
  { href: "/library", label: "Library" },
  { href: "/registry", label: "Registry" },
];

export default function NotFound() {
  return (
    <article className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-8">
      <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">Not in the ledger</p>
      <h1 className="mt-4 text-4xl">This page is not part of the Chronicle.</h1>
      <p className="mt-4 text-lg leading-8 text-[var(--gc-brown-soft)]">
        The address may be private, mistyped, or not yet set.
      </p>
      <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="font-semibold text-[var(--gc-accent)] underline-offset-4 hover:underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
