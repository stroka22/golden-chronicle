import { barcodeLookupKeys } from "./barcode";
import type { ProductKind } from "./types";

const TIMEOUT_MS = 6000;
const USER_AGENT = "GoldenChronicleLabelCheck/1.0 (https://www.goldenchronicle.com/label-check)";

export type OpenPetFoodFactsProduct = {
  barcode: string;
  brand: string;
  name: string;
  ingredients: string;
  kind: ProductKind;
  source: "open-pet-food-facts";
};

type OffResponse = {
  status?: number;
  product?: {
    product_name?: string;
    product_name_en?: string;
    brands?: string;
    ingredients_text?: string;
    ingredients_text_en?: string;
    categories?: string;
  };
};

export async function lookupOpenPetFoodFacts(barcode: string): Promise<OpenPetFoodFactsProduct | null> {
  for (const code of barcodeLookupKeys(barcode)) {
    const found = await fetchProduct(code);
    if (found) return found;
  }
  return null;
}

async function fetchProduct(barcode: string): Promise<OpenPetFoodFactsProduct | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(`https://world.openpetfoodfacts.org/api/v2/product/${encodeURIComponent(barcode)}.json`, {
      signal: controller.signal,
      headers: { Accept: "application/json", "User-Agent": USER_AGENT },
      cache: "no-store",
    });
    if (!response.ok) return null;
    const data = (await response.json()) as OffResponse;
    if (data.status !== 1 || !data.product) return null;
    const ingredients = (data.product.ingredients_text_en || data.product.ingredients_text || "").trim();
    const name = (data.product.product_name_en || data.product.product_name || "").trim();
    if (!ingredients && !name) return null;
    const categories = (data.product.categories || "").toLowerCase();
    const kind: ProductKind = /treat|snack|chew/.test(categories) ? "treat" : "food";
    return {
      barcode,
      brand: (data.product.brands || "").split(",")[0]?.trim() || "",
      name: name || `Barcode ${barcode}`,
      ingredients,
      kind,
      source: "open-pet-food-facts",
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
