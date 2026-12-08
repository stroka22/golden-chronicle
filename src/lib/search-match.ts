/** Query words we are willing to match. Single letters are never a search. */
export function queryTokens(query: string) {
  return [...query.toLowerCase().matchAll(/[a-z0-9]{2,}/g)].map((match) => match[0]);
}

/** Whole word, or a word that starts with the token. Not a stem and not a single letter. */
export function hasWordOrPrefix(text: string, token: string) {
  if (token.length < 2) return false;
  const words = text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  return words.some((word) => word === token || word.startsWith(token));
}

export function matchesQuery(query: string, text: string) {
  const tokens = queryTokens(query);
  if (tokens.length === 0) return false;
  return tokens.every((token) => hasWordOrPrefix(text, token));
}

/**
 * Keep a Pagefind hit only when every query word is a whole word or a prefix
 * in the title or body, and the score is not a tiny tail behind a strong hit.
 */
export function keepSearchHit(query: string, title: string, body: string, score: number, bestScore: number) {
  if (!matchesQuery(query, `${title}\n${body}`)) return false;
  if (bestScore >= 1 && score < bestScore * 0.08) return false;
  return true;
}

function startsSentence(text: string) {
  return /^[A-Z0-9“"‘]/.test(text.trim());
}

/**
 * Start the snippet at a sentence boundary when one is already in the excerpt.
 * Otherwise start at the matched term and lead with an ellipsis.
 */
export function tidyExcerpt(excerpt: string) {
  const clean = excerpt.replace(/<(?!\/?mark\b)[^>]*>/gi, "").replace(/\s+/g, " ").trim();
  if (!clean) return "";
  const markAt = clean.search(/<mark\b/i);
  if (markAt < 0) {
    return startsSentence(clean) ? clean : `… ${clean.replace(/^[^A-Za-z0-9“"‘]+/, "")}`;
  }
  const before = clean.slice(0, markAt);
  const plainBefore = before.replace(/<\/?mark>/gi, "");
  if (!plainBefore.trim()) {
    const marked = clean.slice(markAt).replace(/^<mark[^>]*>/i, "");
    const word = marked.replace(/<\/mark>.*/i, "");
    return startsSentence(word) ? clean.slice(markAt).trim() : `… ${clean.slice(markAt).trim()}`;
  }
  if (/[.!?]["”']?\s*$/.test(plainBefore)) return clean.slice(markAt).trim();
  const boundary = /[.!?]["”']?\s+(?=[A-Z0-9“"‘])/g;
  let cut = -1;
  let match: RegExpExecArray | null;
  while ((match = boundary.exec(plainBefore))) cut = match.index + match[0].length;
  if (cut >= 0) {
    const start = plainBefore.slice(cut).trim();
    const at = start ? clean.indexOf(start.slice(0, Math.min(24, start.length))) : -1;
    if (at >= 0) return clean.slice(at).trim();
  }
  if (startsSentence(plainBefore.trim()) && plainBefore.trim().length > 0 && plainBefore.trim().length < 80) return clean;
  return `… ${clean.slice(markAt).trim()}`;
}
