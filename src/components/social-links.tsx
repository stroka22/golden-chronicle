import type { OfficialSocialId } from "@/content/social-links";
import { officialSocialLinks } from "@/content/social-links";

/** Simple single-colour brand glyphs (drawn inline so no icon library or network request is needed). */
function SocialIcon({ id }: { id: OfficialSocialId }) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", "aria-hidden": true, focusable: false } as const;
  switch (id) {
    case "instagram":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.9}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...common} fill="currentColor">
          <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
        </svg>
      );
    case "pinterest":
      return (
        <svg {...common} fill="currentColor">
          <path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 0-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.9-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.2-.9 3.5-.2 1 .5 1.9 1.6 1.9 1.9 0 3.3-2 3.3-4.9 0-2.6-1.8-4.3-4.5-4.3a4.6 4.6 0 0 0-4.8 4.7c0 .9.4 1.9.8 2.4.1.1.1.2.1.3l-.3 1.2c0 .2-.2.2-.4.1-1.3-.6-2.1-2.5-2.1-4 0-3.3 2.4-6.3 6.9-6.3 3.6 0 6.4 2.6 6.4 6 0 3.6-2.3 6.5-5.4 6.5-1.1 0-2-.5-2.4-1.2l-.6 2.5c-.2.9-.8 2-1.2 2.7A10 10 0 1 0 12 2z" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...common} fill="currentColor">
          <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z" />
        </svg>
      );
  }
}

/** "Follow Golden Chronicle" row of official social links, shown in the site footer. */
export function FooterSocialLinks() {
  if (officialSocialLinks.length === 0) return null;
  return (
    <nav aria-label="Golden Chronicle on social media" className="mt-6 flex flex-col items-center gap-2 border-t border-[var(--gc-line)] pt-6">
      <p className="text-xs font-semibold tracking-[0.18em] text-[#1f3d2e] uppercase">Follow Golden Chronicle</p>
      <ul className="mx-auto grid w-64 max-w-full grid-cols-2 gap-2 sm:w-auto sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
        {officialSocialLinks.map((link) => (
          <li key={link.id} className="flex">
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Golden Chronicle on ${link.label} (${link.handle}), opens in a new tab`}
              className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 sm:w-auto rounded-full border border-[var(--gc-line)] bg-[var(--gc-surface)] px-3 sm:gap-2 sm:px-4 text-sm font-semibold text-[#1f3d2e] transition-colors hover:border-[var(--gc-gold)] hover:bg-[var(--gc-gold-soft)]/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gc-gold)]"
            >
              <SocialIcon id={link.id} />
              <span>{link.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
