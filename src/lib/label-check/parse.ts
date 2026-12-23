const INGREDIENT_HEADING = /^(ingredients?|ingredient statement|composition)\s*[:\-–]?\s*/i;

/** Split a label list on commas that are not inside parentheses or brackets. */
export function splitIngredientList(text: string): string[] {
  const items: string[] = [];
  let current = "";
  let depth = 0;
  for (const char of text) {
    if (char === "(" || char === "[" || char === "{") depth += 1;
    if (char === ")" || char === "]" || char === "}") depth = Math.max(0, depth - 1);
    if ((char === "," || char === ";" || char === "•" || char === "\n") && depth === 0) {
      const trimmed = current.replace(/\s+/g, " ").trim();
      if (trimmed) items.push(trimmed);
      current = "";
      continue;
    }
    current += char;
  }
  const last = current.replace(/\s+/g, " ").trim();
  if (last) items.push(last);
  return items;
}

export function normalizeIngredient(value: string): string {
  return value
    .toLowerCase()
    .replace(/[®™©]/g, "")
    .replace(/[_/]+/g, " ")
    .replace(/[^a-z0-9+&.'%\-\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function parseIngredients(raw: string): string[] {
  const cleaned = raw.replace(INGREDIENT_HEADING, "").replace(/\u00a0/g, " ").trim();
  if (!cleaned) return [];
  return splitIngredientList(cleaned).map((item) => item.replace(/\.$/, "").trim()).filter(Boolean);
}

export function ingredientHaystack(ingredients: readonly string[]): string {
  return ingredients.map(normalizeIngredient).join(" | ");
}

export function matchesAny(haystack: string, patterns: readonly RegExp[]): string[] {
  const hits: string[] = [];
  for (const pattern of patterns) {
    const match = haystack.match(pattern);
    if (match?.[0]) hits.push(match[0].trim());
  }
  return [...new Set(hits)];
}

export function findMatchingIngredients(ingredients: readonly string[], patterns: readonly RegExp[]): string[] {
  return ingredients.filter((item) => {
    const normalized = normalizeIngredient(item);
    return patterns.some((pattern) => pattern.test(normalized));
  });
}

export function firstIngredients(ingredients: readonly string[], count: number): string[] {
  return ingredients.slice(0, count);
}
