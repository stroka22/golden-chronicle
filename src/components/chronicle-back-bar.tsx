import Link from "next/link";

/**
 * Sticky way back inside the signed-in Chronicle account. Sits just under the site header and stays
 * in view while scrolling, on phones too. Shows "← Leo's Chronicle" on sub-pages, with a small
 * breadcrumb (Your Chronicles / Leo's Chronicle / this page) on wider screens.
 */
export function ChronicleBackBar({
  href,
  label,
  trail = [],
  current,
}: {
  href: string;
  /** Text after the arrow, e.g. "Leo's Chronicle". */
  label: string;
  /** Breadcrumb items before the current page, shown from the small breakpoint up. */
  trail?: { href: string; label: string }[];
  /** Current page name, shown at the end of the breadcrumb on wider screens. */
  current?: string;
}) {
  return (
    <nav
      aria-label="Back"
      className="sticky top-16 z-30 -mx-4 mb-2 border-b border-[var(--gc-line)] bg-[rgba(252,247,238,0.96)] px-4 backdrop-blur-sm sm:-mx-8 sm:px-8 print:hidden"
    >
      <div className="flex min-h-12 items-center gap-3">
        <Link
          href={href}
          className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-full pr-3 text-[0.95rem] font-semibold text-[#1F3D2E] no-underline hover:text-[#8E2C3F]"
        >
          <span aria-hidden="true" className="text-lg leading-none">←</span>
          <span className="truncate">{label}</span>
        </Link>
        {trail.length > 0 ? (
          <ol className="ml-auto hidden min-w-0 items-center gap-2 text-sm text-[var(--gc-brown-soft)] sm:flex">
            {trail.map((item) => (
              <li key={item.href + item.label} className="flex items-center gap-2">
                <Link href={item.href} className="truncate no-underline hover:underline">
                  {item.label}
                </Link>
                <span aria-hidden="true">/</span>
              </li>
            ))}
            {current ? (
              <li aria-current="page" className="truncate font-semibold text-[var(--gc-brown-deep)]">
                {current}
              </li>
            ) : null}
          </ol>
        ) : null}
      </div>
    </nav>
  );
}
