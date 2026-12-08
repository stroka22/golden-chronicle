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

function stripMarks(value: string) {
  return value.replace(/<\/?mark>/gi, "");
}

function normalizeSpace(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

/** Drop a repeated title or H1 from the front so the snippet opens on the description. */
export function stripLeadingTitle(text: string, title: string) {
  let rest = normalizeSpace(stripMarks(text));
  const target = normalizeSpace(stripMarks(title));
  if (!target) return rest;
  const lowerTitle = target.toLowerCase();
  while (rest.toLowerCase().startsWith(lowerTitle)) {
    rest = rest.slice(target.length).replace(/^[\s.:,;–—-]+/, "").trim();
  }
  return rest;
}

function splitSentences(text: string) {
  const sentences: string[] = [];
  let start = 0;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (char !== "." && char !== "!" && char !== "?") continue;
    if (char === "." && /\d/.test(text[index - 1] ?? "") && /\d/.test(text[index + 1] ?? "")) continue;
    let end = index + 1;
    if (/["”']/.test(text[end] ?? "")) end += 1;
    const gap = /^\s+/.exec(text.slice(end));
    const next = text[end + (gap?.[0].length ?? 0)];
    if (next && !/[A-Z0-9“"‘]/.test(next)) continue;
    const sentence = text.slice(start, end).trim();
    if (sentence) sentences.push(sentence);
    start = end + (gap?.[0].length ?? 0);
    index = Math.max(start - 1, index);
  }
  const tail = text.slice(start).trim();
  if (tail) sentences.push(tail);
  return sentences;
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** A sentence that only makes sense if you already read the previous one, or another article. */
export function needsEarlierContext(sentence: string) {
  const text = sentence.replace(/\s+/g, " ").trim();
  if (/\bthat (fact|pattern|point|line)\b/i.test(text)) return true;
  if (/\bthe [\p{L}\p{N}’'-]+ article\b/iu.test(text)) return true;
  if (/\bThe sentence is\b/.test(text)) return true;
  if (/^(?:they|this|these|it|that)\b/i.test(text)) return true;
  return false;
}

function markTokens(sentence: string, query: string) {
  const tokens = queryTokens(query);
  if (tokens.length === 0) return sentence;
  const pattern = new RegExp(`\\b(?:${tokens.map(escapeRegExp).join("|")})[a-z0-9]*`, "gi");
  return sentence.replace(pattern, (word) => `<mark>${word}</mark>`);
}

/**
 * A snippet starts at a sentence boundary: the sentence that contains the
 * match, plus the next sentence when the match is only a short subheading.
 * A leading title or H1 is removed first. No leading ellipsis.
 */
export function snippetFrom(title: string, content: string, query: string) {
  const text = stripLeadingTitle(content, title);
  const sentences = splitSentences(text);
  if (sentences.length === 0) return "";
  let index = sentences.findIndex((sentence) => matchesQuery(query, sentence) && !needsEarlierContext(sentence));
  if (index < 0) {
    const contextual = sentences.findIndex((sentence) => matchesQuery(query, sentence));
    if (contextual >= 0) {
      const follow = sentences.slice(contextual + 1).findIndex((sentence) => !needsEarlierContext(sentence));
      if (follow >= 0) {
        index = contextual + 1 + follow;
      } else {
        let earlier = -1;
        for (let cursor = contextual - 1; cursor >= 0; cursor -= 1) {
          if (!needsEarlierContext(sentences[cursor] ?? "")) {
            earlier = cursor;
            break;
          }
        }
        index = earlier >= 0 ? earlier : contextual;
      }
    }
  }
  const start = index >= 0 ? index : 0;
  let chosen = sentences[start] ?? "";
  const next = sentences[start + 1];
  if (next && chosen.length < 80 && !needsEarlierContext(next)) chosen = `${chosen} ${next}`;
  return markTokens(chosen, query);
}
