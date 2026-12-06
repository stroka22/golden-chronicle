import Link from "next/link";
import { connection } from "next/server";

type FooterColumn = {
  heading: string;
  links: { href: string; label: string }[];
};

export async function SiteFooter({ signedIn }: { signedIn: boolean }) {
  await connection();
  const year = new Date().getFullYear();

  const columns: FooterColumn[] = [
    {
      heading: "Registry",
      links: [
        { href: "/registry", label: "The Registry" },
        { href: signedIn ? "/dashboard/chronicles/new" : "/signup", label: "Start a Chronicle" },
        { href: "/memory-book", label: "Memory Book" },
        { href: "/pricing", label: "Pricing" },
      ],
    },
    {
      heading: "Learn",
      links: [
        { href: "/knowledge", label: "Library" },
        { href: "/history", label: "History" },
        { href: "/puppies", label: "Puppy Guide" },
        { href: "/leo", label: "Leo’s Corner" },
        { href: "/tools", label: "Tools" },
        { href: "/games", label: "Games" },
      ],
    },
    {
      heading: "Coming soon",
      links: [
        { href: "/directory", label: "Breeders & Rescues" },
        { href: "/gear", label: "Golden Gear" },
        { href: "/events", label: "Events" },
      ],
    },
    {
      heading: "About",
      links: [
        { href: "/editorial-standards", label: "Editorial standards" },
        { href: "/affiliate-disclosure", label: "Affiliate disclosure" },
      ],
    },
  ];

  return (
    <footer className="mt-16 border-t border-[var(--gc-line)] print:hidden">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-8">
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
          {columns.map((column) => (
            <div key={column.heading}>
              <h2 className="text-lg text-[var(--gc-brown-deep)]">{column.heading}</h2>
              <ul className="mt-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-11 items-center text-sm text-[var(--gc-accent)] underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="mt-10 border-t border-[var(--gc-line)] pt-6 text-center">
          <p className="text-sm text-[var(--gc-brown-soft)]">© {year} Golden Chronicle. For extraordinary companions.</p>
          <p className="mt-2 text-sm text-[var(--gc-brown-soft)]">Everything Golden Retriever. Guides, tools, stories and gear. Not a social feed.</p>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-[var(--gc-brown-soft)]">
            Golden Chronicle is not affiliated with the GRCA, AKC, OFA or Morris Animal Foundation. Nothing here is veterinary
            advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
