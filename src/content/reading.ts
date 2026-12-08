import type { Section } from "@/content/types";

/** Body words only: paragraphs and bullets, not titles or source lists. */
export function bodyWordCount(description: string, sections: Section[]) {
  const parts = [description];
  for (const section of sections) {
    parts.push(...section.paragraphs, ...(section.bullets ?? []));
  }
  return parts.join(" ").trim().split(/\s+/).filter(Boolean).length;
}

/** About 200 words a minute, rounded, with a floor of one minute. */
export function readingMinutesFromWords(words: number) {
  return Math.max(1, Math.round(words / 200));
}

export function readingMinutes(description: string, sections: Section[]) {
  return readingMinutesFromWords(bodyWordCount(description, sections));
}
