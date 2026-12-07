import type { EbaySearch } from "@/lib/ebay";

/**
 * eBay searches, not item listings. customId is the EPN placement id.
 * Notes stay factual: no prices, ratings, or claims that we have used an item.
 */

export const gearEbaySearches: readonly EbaySearch[] = [
  {
    customId: "gear-slicker-brush",
    keywords: "dog slicker brush",
    label: "Slicker brushes and undercoat rakes",
    note: "A search for grooming tools. Used brushes are common. This is not a brush we have tested.",
  },
  {
    customId: "gear-large-crate",
    keywords: "large dog crate",
    label: "Large dog crates",
    note: "A search for crates sized for a large dog. Listings change, and we do not name a brand.",
  },
  {
    customId: "gear-large-bed",
    keywords: "large dog bed",
    label: "Large dog beds",
    note: "A search for beds. We do not name a price, a size chart, or a seller.",
  },
  {
    customId: "gear-life-jacket",
    keywords: "dog life jacket",
    label: "Dog life jackets",
    note: "A search for life jackets made for dogs. Fit and condition are on the listing, for you to judge.",
  },
];

export const historyEbaySearches: readonly EbaySearch[] = [
  {
    customId: "history-breed-books",
    keywords: "golden retriever book",
    label: "Breed books",
    note: "Used and out-of-print books about the breed. A search, not a reading list we have reviewed.",
  },
  {
    customId: "history-prints",
    keywords: "vintage golden retriever print",
    label: "Prints and older artwork",
    note: "A search for prints. We do not vouch for age or whether a piece is what the listing claims.",
  },
  {
    customId: "history-figurines",
    keywords: "golden retriever figurine",
    label: "Figurines and collectibles",
    note: "A search for small Golden Retriever collectibles. Listings expire; the search does not.",
  },
];

export const memoryEbaySearches: readonly EbaySearch[] = [
  {
    customId: "memory-photo-frame",
    keywords: "dog photo frame",
    label: "Photo frames",
    note: "A search for frames. We do not name a size, a brand, or a price.",
  },
  {
    customId: "memory-photo-album",
    keywords: "dog photo album",
    label: "Photo albums",
    note: "A search for albums. This is not a product Memory Book Press sells.",
  },
  {
    customId: "memory-keepsake",
    keywords: "pet memorial stone",
    label: "Memorial stones and keepsakes",
    note: "A search for garden stones and small memorials. Nothing here is required.",
  },
];
