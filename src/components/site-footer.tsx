import Link from "next/link";
import { connection } from "next/server";
import { BackToTopLink } from "@/components/back-to-top";
import { footerCompanyLinks, footerSectionLinks } from "@/content/nav-data";
import { FooterNewsletterSignup } from "@/components/newsletter-signup";
import { FooterSocialLinks } from "@/components/social-links";

export async function SiteFooter() {
  await connection();
  const year = new Date().getFullYear();

  return (
    <footer data-pagefind-ignore="" className="mt-16 border-t border-[var(--gc-line)] print:hidden">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
        <BackToTopLink />
        <FooterNewsletterSignup className="mb-8" />
        <nav aria-label="Footer" className="grid gap-6">
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {footerSectionLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                      className="inline-flex min-h-11 min-w-11 items-center px-3 text-sm font-semibold text-[var(--gc-accent)] underline-offset-4 hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 border-t border-[var(--gc-line)] pt-4">
            {footerCompanyLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                      className="inline-flex min-h-11 min-w-11 items-center px-3 text-sm text-[var(--gc-brown-soft)] underline-offset-4 hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <FooterSocialLinks />
        <div className="mt-6 text-center">
          <p className="mx-auto max-w-2xl text-sm leading-6 text-[var(--gc-brown-soft)]">
            Golden Chronicle may earn a commission from links on this site, including through the eBay Partner Network; as
            an Amazon Associate we earn from qualifying purchases.
          </p>
          <p className="mt-4 text-sm text-[var(--gc-brown-soft)]">© {year} Golden Chronicle. For extraordinary companions.</p>
          <p className="mt-2 text-sm text-[var(--gc-brown-soft)]">
            <Link href="/llms.txt" className="inline-flex min-h-11 min-w-11 items-center px-3 underline-offset-4 hover:underline">
              Site summary for AI assistants
            </Link>
            <span aria-hidden="true"> · </span>
            <Link href="/llms-full.txt" className="inline-flex min-h-11 min-w-11 items-center px-3 underline-offset-4 hover:underline">
              Full guide text
            </Link>
          </p>
          <p className="mt-2 text-sm text-[var(--gc-brown-soft)]">
            Everything Golden Retriever. Guides, stories, and the Chronicle registry. Not a social feed.
          </p>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-[var(--gc-brown-soft)]">
            Golden Chronicle is not affiliated with the GRCA, AKC, OFA, or Morris Animal Foundation. Nothing here is
            veterinary advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
