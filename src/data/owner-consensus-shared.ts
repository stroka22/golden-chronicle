/** Shared wording for Golden Owner Consensus guides. */

export const researchedIso = "2026-12-13";
export const researchedLabel = "Dec 13, 2026";

/** Standard honest method paragraphs; `sourceKinds` names what this guide actually drew on. */
export function consensusMethod(sourceKinds: string, evidenceNote: string): readonly string[] {
  return [
    `This is a Golden Owner Consensus, not in-house lab testing. We did not buy or test these products. Each pick synthesizes what people repeat in public places (${sourceKinds}), along with maker specs. Everything is in our own words, and we do not copy Amazon reviews.`,
    `${evidenceNote} Each card has an evidence line that says how strong our sources are. We opened each Amazon product page to confirm it matches the exact model, and we show no prices or star ratings, because they change.`,
  ];
}
