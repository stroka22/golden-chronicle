const TIMEOUT_MS = 5000;
const CACHE_MS = 30 * 60 * 1000;

export type RecallHit = {
  recallNumber: string;
  product: string;
  reason: string;
  status: string;
  date: string;
  classification: string;
};

type CacheEntry = { expires: number; hits: RecallHit[] };
const cache = new Map<string, CacheEntry>();

type FdaResponse = {
  results?: {
    recall_number?: string;
    product_description?: string;
    reason_for_recall?: string;
    status?: string;
    recall_initiation_date?: string;
    classification?: string;
  }[];
};

function cleanBrand(brand: string): string {
  return brand.replace(/[^a-zA-Z0-9 &'-]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
}

export async function lookupRecalls(brand: string): Promise<{ available: boolean; hits: RecallHit[]; note: string }> {
  const query = cleanBrand(brand);
  if (query.length < 2) {
    return { available: true, hits: [], note: "Add a brand name to check FDA enforcement reports." };
  }

  const cached = cache.get(query.toLowerCase());
  if (cached && cached.expires > Date.now()) {
    return { available: true, hits: cached.hits, note: noteFor(cached.hits) };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const search = encodeURIComponent(`product_description:"${query}"`);
    const response = await fetch(`https://api.fda.gov/food/enforcement.json?search=${search}&limit=8`, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (response.status === 404) {
      cache.set(query.toLowerCase(), { expires: Date.now() + CACHE_MS, hits: [] });
      return { available: true, hits: [], note: "No matching FDA enforcement reports were found for this brand name." };
    }
    if (!response.ok) {
      return { available: false, hits: [], note: "The FDA recall lookup is unavailable right now. The label check still stands." };
    }
    const data = (await response.json()) as FdaResponse;
    const hits = (data.results ?? [])
      .map((row) => ({
        recallNumber: row.recall_number ?? "",
        product: row.product_description ?? "",
        reason: row.reason_for_recall ?? "",
        status: row.status ?? "",
        date: row.recall_initiation_date ?? "",
        classification: row.classification ?? "",
      }))
      .filter((hit) => /dog|puppy|canine|pet/i.test(`${hit.product} ${hit.reason}`) || hit.product.length > 0)
      .slice(0, 5);
    cache.set(query.toLowerCase(), { expires: Date.now() + CACHE_MS, hits });
    return { available: true, hits, note: noteFor(hits) };
  } catch {
    return { available: false, hits: [], note: "The FDA recall lookup timed out. The label check still stands." };
  } finally {
    clearTimeout(timer);
  }
}

function noteFor(hits: RecallHit[]): string {
  if (hits.length === 0) return "No matching FDA enforcement reports were found for this brand name.";
  return "These are public FDA enforcement reports that mention this brand. A brand-name match is not proof that this bag is recalled. Check the lot code on your package and the FDA recall page.";
}
