import { textLinkClass } from "@/components/tools/tool-page";
import type { Citation } from "@/data/pet-insurance";

export function CitationLinks({ citations }: { citations: readonly Citation[] }) {
  return (
    <ul className="mt-3 space-y-2">
      {citations.map((citation) => (
        <li key={citation.id} className="text-sm leading-6">
          <a href={citation.url} rel="noopener noreferrer" target="_blank" className={textLinkClass}>
            {citation.source}: {citation.title}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <span className="block text-[var(--gc-brown-soft)]">{citation.asOf}</span>
        </li>
      ))}
    </ul>
  );
}
