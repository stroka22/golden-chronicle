import { amazonPicks, type AmazonPick } from "@/data/amazon-picks";

/**
 * Gift lists for /gear/christmas-gifts. Every product here is a checked pick
 * from `amazon-picks.ts`, looked up by ASIN. There is no ASIN, price, or
 * rating on this file. A missing ASIN fails the build.
 */

export type GiftCategory = {
  id: string;
  title: string;
  kicker: string;
  intro: string;
  asins: readonly string[];
};

export const giftCategories: readonly GiftCategory[] = [
  {
    id: "under-the-tree",
    title: "Under the tree: big cozy gifts",
    kicker: "The big one",
    intro:
      "A bed or crate is the gift a Golden uses every single day. Measure your dog stretched out before you order, because a Golden who is between sizes is happier on the larger bed.",
    asins: ["B0BDLGZCTY", "B09D2XLCNK", "B0GRBV8C2B", "B07PF1LDMP", "B000QFT1RC"],
  },
  {
    id: "stocking-stuffers",
    title: "Stocking stuffers and enrichment puzzles",
    kicker: "Small and clever",
    intro:
      "Goldens are food-motivated and quick learners, so a puzzle that makes them work for a treat is a gift they will actually enjoy. Freeze a stuffed toy overnight and it lasts longer on Christmas morning.",
    asins: ["B09FPTDBRZ", "B097DT9C11", "B00N54E9MI", "B0C15QKM3X", "B0711Y9XTF", "B0002DHNZA"],
  },
  {
    id: "fetch-swim-winter",
    title: "Fetch, swim, and winter adventure",
    kicker: "For the retriever",
    intro:
      "This is what the breed was made for. Fetch toys that float, a launcher that saves your shoulder, a life jacket for open water, and a reflective leash for walks in the early winter dark.",
    asins: [
      "B00280MUVM",
      "B00006IX59",
      "B008ESY894",
      "B00CI50LSQ",
      "B0017JDGZO",
      "B004A7X21I",
      "B0081XIK4Q",
      "B0CLB5H8MZ",
      "B08574XLL8",
    ],
  },
  {
    id: "puppys-first-christmas",
    title: "Puppy’s first Christmas",
    kicker: "Tiny paws, big year",
    intro:
      "A puppy outgrows a harness or bed in weeks, so the best first-Christmas gifts are the ones that last: training tools and a bowl that teaches good habits. We have not checked puppy toys yet, so none are listed.",
    asins: ["B07F6FTTM7", "B0CQQF67P1", "B000H0ZJIG", "B0787KPCPX"],
  },
  {
    id: "spa-day",
    title: "Spa day and grooming gifts",
    kicker: "Feathers and undercoat",
    intro:
      "A Golden’s double coat sheds year round and blows out twice a year. A good slicker and undercoat rake make the weekly brush quicker and kinder, and the nail grinder pairs well with a few treats.",
    asins: ["B000YIWVA0", "B00ZGPI3OY", "B07P2N8HQH", "B07MZDTG76", "B07W85ZPL1"],
  },
  {
    id: "senior-comfort",
    title: "Senior Golden comfort gifts",
    kicker: "For the grey muzzle",
    intro:
      "An older Golden does not need more toys. Grip, a soft landing, and an easier way into the car are the gifts that give back the most. Ask your vet if your dog is slipping or stiff.",
    asins: ["B0B1ZYGR52", "B0016HPTFW", "B0016HNU12", "B0BHKN1G9C", "B0D89V1RX1"],
  },
] as const;

const byAsin = new Map<string, AmazonPick>(amazonPicks.map((pick) => [pick.asin, pick]));

export function giftPicks(category: GiftCategory): AmazonPick[] {
  return category.asins.map((asin) => {
    const pick = byAsin.get(asin);
    if (!pick) throw new Error(`Gift ${asin} is not in the checked Amazon picks.`);
    return pick;
  });
}

export const allGiftPicks: AmazonPick[] = giftCategories.flatMap(giftPicks);

if (new Set(allGiftPicks.map((p) => p.asin)).size !== allGiftPicks.length) {
  throw new Error("A gift is listed in two categories.");
}

/** Chews we leave out of the stocking. Matches the Library article on bones and chews. */
export const leaveOutOfStocking = [
  "Antlers",
  "Rawhide",
  "Hooves",
  "Yak and other hard cheese chews",
  "Hard nylon bones",
] as const;
