import { articlePath, articles } from "@/content/library";
import { chapterPath, chapters } from "@/content/puppy-guide";
import { puppyChapterPath, puppyChapters } from "@/content/puppy-chapters";
import { libraryArticles, libraryPath } from "@/content/site-library";
import type { AmazonSectionPlacement } from "@/components/amazon-shop";
import { amazonPickCategories, amazonPicks, type AmazonPickCategoryId } from "@/data/amazon-picks";
import { amazonOfferUrl, amazonProductUrl, type AmazonSearch } from "@/lib/amazon";

/**
 * Amazon links for pages that already recommend a kind of item.
 * A row keeps a search unless `checkedProduct` names one product on the
 * December 8, 2026 list that the search was for.
 */

const checkedProduct: Record<string, { asin: string; note: string }> = {
  "dog slicker brush": {
    asin: "B000YIWVA0",
    note: "Checked product: Coastal Pet Safari self-cleaning slicker brush, Large. We have not used it on a Golden.",
  },
  "dog undercoat rake": {
    asin: "B07P2N8HQH",
    note: "Checked product: Maxpower Planet undercoat rake, Large. Use it gently, on the body only.",
  },
  "large dog crate": {
    asin: "B000QFT1RC",
    note: "Checked product: MidWest 42-inch iCrate, for about 71–90 lb. Measure your dog. A borrowed crate of the right size is fine.",
  },
  "large dog crate with divider": {
    asin: "B09G4MP29H",
    note: "Checked product: Amazon Basics 42-inch crate with a divider. Measure your dog.",
  },
  "puppy dog crate": {
    asin: "B09G4MP29H",
    note: "Checked product: Amazon Basics 42-inch crate with a divider, so the space can start small. It is a bedroom, not a punishment.",
  },
  "large dog bed": {
    asin: "B0BDLGZCTY",
    note: "Checked product: EHEYCIGA XL bed, 44 by 32 inches. “Orthopedic” on the listing is a marketing word, not a medical one.",
  },
  "large padded dog bed": {
    asin: "B0BDLGZCTY",
    note: "Checked product: EHEYCIGA XL bed, 44 by 32 inches. “Orthopedic” on the listing is a marketing word, not a medical one.",
  },
  "large supportive dog bed": {
    asin: "B0BDLGZCTY",
    note: "Checked product: EHEYCIGA XL bed, 44 by 32 inches, low enough for many seniors to step onto. “Orthopedic” on the listing is a marketing word.",
  },
  "large dog bed low bolster": {
    asin: "B0BDLGZCTY",
    note: "Checked product: EHEYCIGA XL bed, 44 by 32 inches. The listing does not promise a low bolster.",
  },
  "dog life jacket large breed": {
    asin: "B0081XIK4Q",
    note: "Checked product: Outward Hound Granby life jacket, Large (chest 28–32 in). Use XL if the chest is 33–44 in, and watch the dog in the water.",
  },
  "front clip dog harness large breed": {
    asin: "B000BHT5OE",
    note: "Checked product: PetSafe Easy Walk harness, Large, a front-clip harness. Measure the chest. It does not teach the walk.",
  },
  "large dog harness": {
    asin: "B01M8JT6FT",
    note: "Checked product: rabbitgoo no-pull harness, Large, with a front clip and a back clip. Measure the chest.",
  },
  "6 foot dog leash": {
    asin: "B099WM7ZT7",
    note: "Checked product: Taglory 6-foot rope leash. Not a retractable leash.",
  },
  "large dog leash": {
    asin: "B099WM7ZT7",
    note: "Checked product: Taglory 6-foot rope leash, for a grown dog rather than a puppy lead.",
  },
  "dog leash": {
    asin: "B099WM7ZT7",
    note: "Checked product: Taglory 6-foot rope leash.",
  },
  "dog chew toy large breed": {
    asin: "B0002DHNZA",
    note: "Checked product: KONG Extreme, X-Large. Supervise, and replace it when chunks break off.",
  },
  "dog chew toy": {
    asin: "B0002DHNZA",
    note: "Checked product: KONG Extreme, X-Large. Supervise, and replace it when chunks break off.",
  },
  "long lasting dog chew": {
    asin: "B07NLD18RW",
    note: "Checked product: Natural Farm 6-inch bully sticks. They are calorie-dense. Supervise, and take away the last small piece.",
  },
  "dog tug toy": {
    asin: "B0017JDGZO",
    note: "Checked product: Mammoth 25-inch rope tug. Tug only while you are watching, and throw it away when it frays.",
  },
  "dog food puzzle toy": {
    asin: "B0711Y9XTF",
    note: "Checked product: Outward Hound Nina Ottosson Dog Brick. Supervise, and remove pieces if your dog chews them.",
  },
  "dog nail grinder": {
    asin: "B07W85ZPL1",
    note: "Checked product: Casfuy 2-speed nail grinder. Introduce it slowly, with treats.",
  },
  "dog shampoo": {
    asin: "B005CUTWDE",
    note: "Checked product: Wahl Dry Skin & Itch Relief shampoo, 24 oz. It is not a medicine. Ask your vet about itchy skin.",
  },
  "enzyme cleaner for dog urine": {
    asin: "B071W6CQ7S",
    note: "Checked product: Nature’s Miracle enzymatic stain and odor remover, 32 oz. Test a hidden spot first.",
  },
  "pet accident cleaner": {
    asin: "B071W6CQ7S",
    note: "Checked product: Nature’s Miracle enzymatic stain and odor remover, 32 oz. Test a hidden spot first.",
  },
  "dog baby gate": {
    asin: "B001OC5UNA",
    note: "Checked product: Regalo 36-inch extra-tall gate. For stairs, use a gate that is bolted to the wall.",
  },
  "dog stair gate": {
    asin: "B001OC5UNA",
    note: "Checked product: Regalo 36-inch extra-tall gate. For stairs, use a gate that is bolted to the wall.",
  },
  "long line dog leash": {
    asin: "B072MNCJ8K",
    note: "Checked product: Hi Kiss 30-foot training leash. Use it with a harness, not a collar.",
  },
  "collapsible dog bowl": {
    asin: "B07VLYKS43",
    note: "Checked product: large collapsible dog bowl, two-pack.",
  },
  "large dog car ramp": {
    asin: "B0016HPTFW",
    note: "Checked product: PetSafe Happy Ride telescoping ramp, extra long.",
  },
  "dog ramp for seniors": {
    asin: "B0016HPTFW",
    note: "Checked product: PetSafe Happy Ride telescoping ramp, extra long.",
  },
  "non slip rug runner": {
    asin: "B0D89V1RX1",
    note: "Checked product: a 2-by-6-foot washable runner with a non-slip backing. It is not made as a dog product.",
  },
  "soft dog training treats": {
    asin: "B000H0ZJIG",
    note: "Checked product: Zuke’s Mini Naturals, peanut butter, 16 oz. Count them in the day’s food.",
  },
  "dog treat pouch": {
    asin: "B0CQQF67P1",
    note: "Checked product: heouvo 1.67-cup magnetic treat pouch.",
  },
};

function search(id: string, keywords: string, label: string, note: string): AmazonSearch {
  const product = checkedProduct[keywords];
  if (!product) return { id, keywords, label, note };
  return { id, keywords, label, note: product.note, asin: product.asin };
}

function block(section: string, searches: AmazonSearch[], categories?: readonly AmazonPickCategoryId[]): AmazonSectionPlacement {
  return categories && categories.length > 0 ? { section, searches, categories } : { section, searches };
}

/** A row for one product on the checked list, looked up by ASIN. The ASIN is validated against `amazonPicks` below. */
function checked(id: string, asin: string, label: string, note: string): AmazonSearch {
  const pick = amazonPicks.find((item) => item.asin === asin);
  if (!pick) throw new Error(`Amazon link ${id} uses an ASIN that is not on the checked list: ${asin}`);
  return { id, keywords: pick.displayName.slice(0, 80), label, note, asin };
}

export type AmazonPageLinks = {
  path: string;
  sections: readonly AmazonSectionPlacement[];
};

export const amazonPages: readonly AmazonPageLinks[] = [
  {
    path: "/gear",
    sections: [
      block("", [
        search(
          "gear-slicker",
          "dog slicker brush",
          "Slicker brush",
          "Golden Gear is where we point people who are looking for a brush. This search is not a brush we have tested.",
        ),
        search(
          "gear-rake",
          "dog undercoat rake",
          "Undercoat rake",
          "Named with slicker brushes for a heavy shed. A search, not a rake we own.",
        ),
        search(
          "gear-crate",
          "large dog crate",
          "Large dog crate",
          "A crate a large dog can stand and turn in. Listings change. We do not name a brand.",
        ),
        search(
          "gear-bed",
          "large dog bed",
          "Large dog bed",
          "A search for a bed. We do not name a size chart or a seller.",
        ),
        search(
          "gear-jacket",
          "dog life jacket large breed",
          "Dog life jacket",
          "A life jacket made for a dog. Fit is yours to check.",
        ),
      ]),
    ],
  },
  {
    path: "/memory-book",
    sections: [
      block("", [
        search(
          "memory-frame",
          "dog photo frame",
          "Photo frame",
          "For a picture while a Chronicle cannot be printed. A search, not a frame we sell.",
        ),
        search(
          "memory-album",
          "dog photo album",
          "Photo album",
          "A search for an album. This is not a product Memory Book Press sells.",
        ),
        search(
          "memory-stone",
          "pet memorial stone",
          "Memorial stone",
          "A garden stone or small memorial, if you want one. Nothing here is required.",
        ),
      ]),
    ],
  },
  {
    path: "/puppies",
    sections: [
      block("", [
        search("checklist-crate", "large dog crate with divider", "Adult-sized crate with a divider", "The checklist asks for a crate a Golden can grow into, divided down while the puppy is small."),
        search("checklist-bed", "washable dog bed", "Washable bedding", "Soft bedding the checklist says to put in the quiet corner."),
        search("checklist-bowls", "dog food and water bowls", "Food and water bowls", "The supply list names bowls. Not a raised bowl, and not a brand."),
        search("checklist-collar", "puppy dog collar", "Puppy collar", "A collar that fits now, with room for an ID tag."),
        search("checklist-harness", "puppy dog harness", "Puppy harness", "The checklist says a collar or a harness. This is the harness search."),
        search("checklist-leash", "6 foot dog leash", "Leash", "A leash you can hold. The preparing-the-home chapter says not a retractable one for the first weeks."),
        search("checklist-toys", "puppy chew toys", "Puppy chew toys", "Safe chews made for puppies, large enough not to swallow."),
        search("checklist-treats", "soft dog training treats", "Soft training treats", "Small, soft treats, as the checklist lists them."),
        search("checklist-slicker", "dog slicker brush", "Slicker brush", "The checklist names a slicker brush."),
        search("checklist-comb", "dog grooming comb", "Comb", "Listed with the slicker brush."),
        search("checklist-clippers", "dog nail clippers", "Nail clippers", "The checklist names nail clippers."),
        search("checklist-brush", "dog toothbrush", "Dog toothbrush", "Listed with toothpaste made for dogs."),
        search("checklist-paste", "dog toothpaste", "Dog toothpaste", "Toothpaste made for dogs, not a human tube."),
        search("checklist-enzyme", "enzyme cleaner for dog urine", "Enzyme cleaner", "For accidents. Ordinary cleaners that leave a smell invite a puppy back."),
        search("checklist-bags", "dog poop bags", "Poop bags", "On the supply list."),
        search("checklist-gate", "dog baby gate", "Baby gate", "The checklist says to fit baby gates around the rooms the puppy will use."),
        search("checklist-pen", "large dog exercise pen", "Exercise pen", "Named with the gates, for a sturdy pen a Golden will not outgrow in a month."),
      ]),
    ],
  },
  {
    path: libraryPath("grooming-and-shedding"),
    sections: [
      block("A brushing routine that actually keeps up", [
        search(
          "groom-pin",
          "dog pin brush",
          "Pin brush",
          "The article says a pin brush reaches a Golden coat better than a bristle brush.",
        ),
      ]),
      block("Baths, and why shaving is a poor shortcut", [
        search("groom-shampoo", "dog shampoo", "Dog shampoo", "The article says to use a shampoo made for dogs, and to rinse it out."),
      ]),
      block("Nails, feet, ears, and teeth", [
        search("groom-grinder", "dog nail grinder", "Nail grinder", "The article says to learn a grinder or a clipper if nails click on the floor."),
        search("groom-clipper", "dog nail clippers", "Nail clippers", "The other tool the article names for that trim."),
        search(
          "groom-paste",
          "dog toothpaste",
          "Dog toothpaste",
          "Toothpaste made for dogs is the home step the article points to. The dental article is the full habit.",
        ),
      ]),
    ],
  },
  {
    path: libraryPath("jumping"),
    sections: [
      block("The door, the guests, and the leash", [
        search(
          "jump-gate",
          "dog baby gate",
          "Baby gate",
          "A gate between the dog and the door, so the wrong greeting does not get ten free repetitions.",
        ),
        search(
          "jump-mat",
          "dog training mat",
          "Mat",
          "A mat a few feet back from the door, which is where the article says to ask for the sit.",
        ),
      ]),
    ],
  },
  {
    path: libraryPath("loose-leash-walking"),
    sections: [
      block("Start where the sidewalk is not the teacher", [
        search(
          "leash-harness",
          "front clip dog harness large breed",
          "Front-clip harness",
          "The AKC guidance quoted here recommends a front-clip harness when a large puppy pulls. It does not teach the walk.",
        ),
      ]),
    ],
  },
  {
    path: libraryPath("adopting-a-golden-retriever"),
    sections: [
      block("Gear, without a shopping list of brands", [
        search("adopt-collar", "large dog collar", "Collar", "An adult needs a collar that fits today. Measure the dog. Do not buy the puppy size."),
        search("adopt-harness", "large dog harness", "Harness", "The article says a collar or a harness that fits today. This is the harness search."),
        search("adopt-leash", "large dog leash", "Leash", "A leash for the dog you are bringing home, not a puppy lead."),
        search("adopt-crate", "large dog crate", "Large dog crate", "Large enough to stand and turn in, if you will use one. A borrowed crate of the right size is fine."),
        search("adopt-bed", "large dog bed", "Large dog bed", "A bed for a grown dog. The eBay searches below are the same kind of look."),
        search("adopt-bowl", "dog food and water bowl", "Bowl", "A bowl. The article does not name a brand or a raised stand."),
      ]),
    ],
  },
  {
    path: libraryPath("alone-time"),
    sections: [
      block("Make the place good before you close the door", [
        search("alone-crate", "puppy dog crate", "Crate", "AKC’s confinement area, as this article uses it: a place to relax, not a punishment."),
        search("alone-pen", "dog exercise pen", "Exercise pen", "Named with the crate, for a puppy-proof spot."),
        search("alone-gate", "dog baby gate", "Gate", "Gates around one puppy-proof room, which is the third option the article lists."),
        search("alone-chew", "stuffable dog chew toy", "Food-stuffed chew", "The job AKC uses for the minutes you are gone. Puppy-sized, and watch a new one."),
        search("alone-puzzle", "dog food puzzle toy", "Food puzzle", "Hidden kibble and food puzzles are the other options the article lists."),
      ]),
    ],
  },
  {
    path: libraryPath("bite-inhibition"),
    sections: [
      block("End the game, and hand over a legal chew", [
        search("bite-chew", "dog chew toy large breed", "Chew toy", "A legal chew you can reach before the teeth do."),
        search("bite-tug", "dog tug toy", "Tug toy", "A tug toy with rules, which the article prefers to a forearm."),
      ]),
    ],
  },
  {
    path: libraryPath("swimming-safety"),
    sections: [
      block("A vest, a shallow start, and a person in the water", [
        search(
          "swim-jacket",
          "dog life jacket large breed",
          "Dog life jacket",
          "The AKC article treats a canine life jacket as the first piece of equipment. Fit it at home.",
        ),
      ]),
      block("Lakes, the ocean, and Florida wildlife", [
        search(
          "swim-line",
          "long line dog leash",
          "Long line",
          "A vest and a long line are how the article says you end a swim.",
        ),
      ]),
    ],
  },
  {
    path: libraryPath("heat-safety-in-florida"),
    sections: [
      block("Planning the walk", [
        search(
          "heat-bowl",
          "collapsible dog bowl",
          "Collapsible bowl",
          "A bowl in the leash pouch, so you can offer water before the dog is frantic.",
        ),
      ]),
      block("A Florida week that is fair to the dog", [
        search(
          "heat-chew",
          "dog chew toy",
          "Chew toy",
          "The midday plan in this article is indoor training and a chew, not a noon walk.",
        ),
      ]),
    ],
  },
  {
    path: libraryPath("senior-golden-care"),
    sections: [
      block("Mobility and pain you might not call pain", [
        search(
          "senior-ramp",
          "large dog car ramp",
          "Ramp",
          "A ramp for the car or the porch, once your vet agrees the plan fits this dog.",
        ),
      ]),
      block("The shape of the day", [
        search(
          "senior-bed",
          "large dog bed low bolster",
          "Thick bed",
          "A thick bed with a low bolster edge, so a stiff dog can lie down without a drop.",
        ),
      ]),
    ],
  },
  {
    path: libraryPath("hip-dysplasia"),
    sections: [
      block("What you might see at home", [
        search(
          "hip-bed",
          "large padded dog bed",
          "Padded bed",
          "OFA’s page, as this article quotes it, says a warm, padded bed helps arthritic pain. Not a drug, and not a price.",
        ),
      ]),
    ],
  },
  {
    path: libraryPath("recall"),
    sections: [
      block("A long line is the safety tool", [
        search(
          "recall-line",
          "long line dog leash",
          "Long line",
          "The line this article uses so you can practice a recall you are allowed to lose.",
        ),
      ]),
    ],
  },
  {
    path: libraryPath("house-training-an-adult"),
    sections: [
      block("The plan is a leash, a spot, and a paycheck", [
        search("house-leash", "dog leash", "Leash", "Merck’s plan, as this article gives it: the dog stays on a leash indoors while you watch."),
        search("house-crate", "large dog crate", "Crate", "A crate where the dog eats and sleeps, when you cannot watch. A bedroom, not a workday jail."),
        search("house-pen", "dog exercise pen", "Pen", "The article’s other confinement option when a crate is the wrong tool."),
      ]),
    ],
  },
  {
    path: libraryPath("goldens-and-children"),
    sections: [
      block("A place the dog is allowed to keep", [
        search("kids-crate", "large dog crate", "Crate", "A place the dog can reach without passing through a child’s arms."),
        search("kids-bed", "large dog bed", "Bed", "A bed in a gated room, which is the other opt-out the article names."),
        search("kids-gate", "dog baby gate", "Gate", "For the room the children are taught not to climb into."),
        search(
          "kids-chew",
          "long lasting dog chew",
          "Long-lasting chew",
          "Fed in that place, with the door closed if a child is too young to leave a bowl alone. Skip a chew you cannot dent; the dental article says why.",
        ),
      ]),
    ],
  },
  {
    path: libraryPath("dental-care"),
    sections: [
      block("What you can do at home", [
        search("dental-brush", "dog toothbrush", "Dog toothbrush", "The article’s home step is a brush on the outer surfaces, after the dog accepts the touch."),
        search("dental-paste", "dog toothpaste", "Dog toothpaste", "Toothpaste made for dogs. Not a dental chew, which the article says to clear with your vet."),
      ]),
    ],
  },
  {
    path: libraryPath("cost-of-owning-a-golden-retriever"),
    sections: [
      block("Food, grooming, and the ordinary month", [
        search("cost-brush", "dog brush", "Brush", "The article calls a brush ordinary equipment, not a luxury brand."),
        search("cost-rake", "dog undercoat rake", "Coat rake", "A decent coat rake, named in the same sentence. The gear page has the used-gear searches."),
      ]),
    ],
  },
  {
    path: libraryPath("traveling-with-a-golden-retriever"),
    sections: [
      block("What to pack, and what the searches below are", [
        search(
          "travel-crate",
          "large dog crate",
          "Large dog crate",
          "Measure your dog against the stand-turn-lie-down test before you buy. The eBay search below is the same kind of look.",
        ),
        search("travel-bowl", "collapsible dog bowl", "Collapsible bowl", "For stretches where a bowl is not sitting on a counter."),
      ]),
    ],
  },
  {
    path: libraryPath("training-basics"),
    sections: [
      block("The small set of skills that carry a household", [
        search(
          "basics-harness",
          "front clip dog harness large breed",
          "Front-clip harness",
          "The article says a front-clip harness can make the physics kinder while you teach loose-leash walking. It does not replace the lesson.",
        ),
        search("basics-mat", "dog training mat", "Mat", "A mat or a bed taught as place, so the dog can settle while the family eats."),
      ]),
      block("Manners that prevent the classic Golden problems", [
        search("basics-toy", "dog chew toy", "Chew toy", "The redirect the article uses the moment teeth touch skin."),
      ]),
    ],
  },
  {
    path: libraryPath("senior-training"),
    sections: [
      block("A mind that still has a job", [
        search("senior-train-puzzle", "dog food puzzle toy", "Food toy", "A food toy an older dog can solve without standing for long."),
        search("senior-train-gate", "dog baby gate", "Gate", "Gates where stairs or a yard opening would let a confused dog get hurt."),
        search("senior-train-leash", "dog leash", "Leash", "A leash in the same places, as this section describes."),
        search("senior-train-ramp", "dog ramp for seniors", "Ramp", "Ramps where the floor or the step is the problem."),
        search("senior-train-rug", "non slip rug runner", "Non-slip rug", "Rugs where the floor is slippery."),
      ]),
    ],
  },
  {
    path: articlePath("senior-comfort-and-mobility"),
    sections: [
      block("Make home easier to navigate", [
        search("know-senior-ramp", "large dog car ramp", "Ramp or steps", "For the car or a favorite sofa."),
        search("know-senior-bed", "large supportive dog bed", "Supportive bed", "A thick, supportive bed, low enough to step onto, in a warm spot."),
        search("know-senior-harness", "dog lift harness with handle", "Harness with a handle", "To steady a dog on steps or in and out of the car."),
        search("know-senior-gate", "dog stair gate", "Stair gate", "The guide says to consider gating steep stairs."),
      ]),
    ],
  },
  {
    path: articlePath("crate-and-house-training"),
    sections: [
      block("Make the crate a good place to be", [
        search("know-crate", "large dog crate with divider", "Crate with a divider", "Room to stand, turn, and lie down, divided while the puppy is small."),
        search("know-crate-chew", "puppy chew toy", "Chew toy", "A safe chew in the crate, which this guide lists with the bedding."),
      ]),
      block("Reward, supervise, repeat", [
        search("know-crate-pen", "dog exercise pen", "Puppy-safe pen", "The guide’s alternative when you cannot watch."),
        search("know-crate-cleaner", "pet accident cleaner", "Pet-accident cleaner", "A cleaner made for pet accidents, so the smell does not invite the puppy back."),
      ]),
    ],
  },
  {
    path: articlePath("teething-and-mouthing"),
    sections: [
      block("Getting through teething", [
        search("know-teeth-toy", "puppy chew toys", "Chew toys", "A few safe chews with different textures, rotated so they stay interesting."),
      ]),
      block("Start tooth care early", [
        search("know-teeth-paste", "dog toothpaste", "Dog toothpaste", "Toothpaste made for dogs, while you teach the mouth to be handled."),
      ]),
    ],
  },
  {
    path: articlePath("training-the-teenage-golden"),
    sections: [
      block("Keep sessions short and rewarding", [
        search("know-teen-gate", "dog baby gate", "Gate", "A gate across the kitchen, so the habit you are changing does not get rehearsed."),
        search("know-teen-line", "long line dog leash", "Long line", "A long line in the park, named in the same sentence as the gate."),
      ]),
      block("The manners that matter most", [
        search("know-teen-mat", "dog training mat", "Mat or bed", "A mat or a bed to settle on while life goes on."),
      ]),
      block("Exercise for body and mind", [
        search("know-teen-puzzle", "dog food puzzle toy", "Food puzzle", "Food puzzles are one of the mental jobs this guide lists."),
      ]),
    ],
  },
  {
    path: puppyChapterPath("preparing-the-home"),
    sections: [
      block("A room the puppy can succeed in", [
        search("prep-gate", "dog baby gate", "Baby gate", "Gates beat a closed door the puppy will scratch."),
        search("prep-pen", "large dog exercise pen", "Exercise pen", "A pen sturdy enough that a growing Golden does not turn it into a toy."),
      ]),
      block("The crate, the bed, and the toilet spot", [
        search("prep-crate", "large dog crate with divider", "Crate with a divider", "An adult-sized crate, divided so the puppy cannot toilet at the far end."),
        search("prep-mat", "washable dog crate mat", "Flat crate mat", "Many puppies do better on a flat mat before a bed they might shred."),
        search("prep-enzyme", "enzyme cleaner for dog urine", "Enzyme cleaner", "Keep it where you can reach it. Enzymatic products are what the chapter says break the residue down."),
      ]),
      block("A short shopping list", [
        search("prep-collar", "puppy dog collar", "Puppy collar", "Fitted so two fingers slide under it, with an ID tag from day one."),
        search("prep-harness", "puppy dog harness", "Puppy harness", "The chapter says a collar or a harness. This is the harness search."),
        search("prep-tag", "dog id tag", "ID tag", "A tag with a phone number. A microchip is not a substitute."),
        search("prep-leash", "6 foot dog leash", "6-foot leash", "A leash you can hold. The chapter says not a retractable leash for the first weeks."),
        search("prep-toys", "puppy chew toys", "Puppy chew toys", "A few toys dull enough not to shatter and large enough not to swallow."),
        search("prep-slicker", "dog slicker brush", "Slicker brush", "The chapter says a slicker or a pin brush."),
        search("prep-pin", "dog pin brush", "Pin brush", "The other brush the chapter names."),
        search("prep-comb", "dog grooming comb", "Soft comb", "Listed with the brushes."),
        search("prep-clippers", "dog nail clippers", "Nail clippers", "Clippers or a grinder you are willing to learn."),
        search("prep-grinder", "dog nail grinder", "Nail grinder", "The other nail tool the chapter names."),
        search("prep-paste", "dog toothpaste", "Dog toothpaste", "Dog toothpaste, with a small brush. You will not do a full groom in week one."),
        search("prep-tooth", "dog toothbrush", "Dog toothbrush", "The small brush that goes with that toothpaste."),
        search("prep-pouch", "dog treat pouch", "Treat pouch", "Useful if you are going to pay the puppy for paw, ear, and mouth touches."),
      ]),
    ],
  },
  {
    path: puppyChapterPath("feeding-a-puppy"),
    sections: [
      block("What else not to feed", [
        search(
          "feed-chew",
          "stuffable dog chew toy",
          "Stuffed chew",
          "The chapter’s way to keep a puppy near the table without feeding from the plate: a stuffed chew on their mat.",
        ),
      ]),
    ],
  },
  {
    path: puppyChapterPath("crate-and-potty-training"),
    sections: [
      block("What the crate is for", [
        search("crate-box", "large dog crate with divider", "Crate with a divider", "Stand, turn, and lie down. Extra space becomes a toilet until the puppy is reliable."),
        search("crate-toy", "stuffable dog chew toy", "Stuffed food toy", "The AKC suggestion this chapter uses for making a closing door predict something good."),
      ]),
      block("The potty rhythm", [
        search("crate-enzyme", "enzyme cleaner for dog urine", "Enzymatic cleaner", "The chapter says to clean indoor accidents with an enzymatic cleaner, and to skip the lecture."),
      ]),
    ],
  },
  {
    path: puppyChapterPath("teething"),
    sections: [
      block("What to hand the puppy", [
        search("teeth-rubber", "stuffable rubber dog toy", "Stuffable rubber toy", "A rubber toy you can stuff and freeze, which is one of the options the chapter names."),
        search("teeth-chew", "puppy chew toys", "Puppy chews", "A few safe chews. If a piece could be swallowed whole, it is too small."),
      ]),
      block("Keep the mouth a place you can touch", [
        search("teeth-brush", "dog toothbrush", "Dog toothbrush", "Start when the gums are not acutely sore."),
        search("teeth-paste", "dog toothpaste", "Dog toothpaste", "Toothpaste made for dogs. Skip human toothpaste."),
      ]),
    ],
  },
  {
    path: puppyChapterPath("basic-commands"),
    sections: [
      block("Come, on a line you trust", [
        search("cmd-line", "long line dog leash", "Long line", "For outdoor recalls, so a squirrel does not become the teacher."),
      ]),
      block("Taking the cues into the house", [
        search("cmd-harness", "puppy dog harness", "Harness", "The chapter says a well-fitted harness can make the first leash steps kinder."),
      ]),
    ],
  },
  {
    path: puppyChapterPath("grooming-a-puppy"),
    sections: [
      block("Handling first, tools second", [
        search("pup-groom-pin", "dog pin brush", "Pin brush", "The adult routine this chapter is building toward uses a pin brush."),
        search("pup-groom-grinder", "dog nail grinder", "Nail grinder", "Introduce it turned off, then the sound, before it ever trims a nail."),
        search("pup-groom-clipper", "dog nail clippers", "Nail clippers", "The other tool the chapter says to show before you use it."),
      ]),
      block("Ears, teeth, and the bath", [
        search("pup-groom-paste", "dog toothpaste", "Dog toothpaste", "Dog toothpaste on the outer surfaces. A few seconds count."),
        search("pup-groom-finger", "dog finger toothbrush", "Finger brush", "The chapter’s first toothbrush is a finger brush."),
        search("pup-groom-shampoo", "dog shampoo", "Dog shampoo", "If you use shampoo, the chapter says it should be made for dogs."),
      ]),
    ],
  },
  {
    path: puppyChapterPath("the-first-year-milestones"),
    sections: [
      block("About 4 to 6 months", [
        search(
          "year-line",
          "long line dog leash",
          "Long line",
          "A recall on a long line in a quiet field is the outdoor step this stretch names.",
        ),
      ]),
    ],
  },
  {
    path: chapterPath("is-a-golden-right-for-you"),
    sections: [
      block("A mouth that wants to carry things", [
        search(
          "right-toys",
          "puppy chew toys",
          "Suitable toys",
          "The chapter says a mouthy Golden needs plenty of suitable toys, and consistent teaching.",
        ),
      ]),
    ],
  },
  {
    path: chapterPath("getting-the-home-ready"),
    sections: [
      block("Set up a calm home base", [
        search("ready-crate", "large dog crate", "Crate", "A crate in the quiet corner, near enough that the puppy is still with the family."),
        search("ready-bed", "washable dog bed", "Washable bedding", "Soft bedding in that crate."),
        search("ready-chew", "puppy chew toy", "Chew toy", "A safe chew in the den the chapter describes."),
        search("ready-gate", "dog baby gate", "Baby gate", "To keep the puppy in safe, easy-to-clean rooms."),
        search("ready-pen", "dog exercise pen", "Exercise pen", "Named with the gates."),
      ]),
      block("Gather the supplies", [
        search("ready-collar", "puppy dog collar", "Collar", "A collar or a harness with an ID tag. This is the collar search."),
        search("ready-harness", "puppy dog harness", "Harness", "The other option the supply list names."),
        search("ready-leash", "dog leash", "Leash", "On the short list for the first weeks."),
        search("ready-toys", "puppy chew toys", "Chew toys", "Safe chew toys. You do not need everything in the pet store."),
        search("ready-treats", "soft dog training treats", "Training treats", "Small, soft treats."),
        search("ready-slicker", "dog slicker brush", "Slicker brush", "Named on the supply list."),
        search("ready-clippers", "dog nail clippers", "Nail clippers", "Named on the supply list."),
        search("ready-tooth", "dog toothbrush", "Dog toothbrush", "Named with the enzyme cleaner and the brush."),
        search("ready-enzyme", "enzyme cleaner for dog urine", "Enzyme cleaner", "For accidents."),
        search("ready-bowls", "dog food and water bowls", "Bowls", "Bowls, plus the food the puppy already eats. This search is the bowls, not a new diet."),
      ]),
    ],
  },
  {
    path: chapterPath("the-first-week"),
    sections: [
      block("Build a simple routine", [
        search(
          "week-brush",
          "soft dog brush",
          "Soft brush",
          "The first week’s handling includes a soft brush, a little at a time, with treats.",
        ),
      ]),
    ],
  },
  {
    path: libraryPath("choosing-a-brush"),
    sections: [
      block(
        "Buy one brush you will use",
        [
          checked("brush-slicker", "B000YIWVA0", "Coastal Pet Safari slicker brush (Large)", "Checked product, self-cleaning slicker brush. We have not used it on a Golden."),
          checked("brush-rake", "B07P2N8HQH", "Maxpower Planet undercoat rake (Large)", "Checked product. A rake reaches the undercoat a slicker alone skims over. Use it gently, on the body only."),
          checked("brush-deshed", "B07MZDTG76", "FURminator deShedding tool (Large)", "Checked product. Use it on a dry, brushed coat, not over mats, and not every day."),
        ],
        ["grooming"],
      ),
    ],
  },
  {
    path: libraryPath("crate-size"),
    sections: [
      block(
        "Buy for the adult, live with the puppy",
        [
          checked("crate-size-midwest", "B000QFT1RC", "MidWest iCrate (42 in)", "Checked product, a 42-inch double-door crate listed for about 71–90 lb. Measure your dog first."),
          checked("crate-size-basics", "B09G4MP29H", "Amazon Basics crate with a divider (42 in)", "Checked product. The divider lets the space start small for a puppy. Measure your dog."),
        ],
        ["crates-gates"],
      ),
    ],
  },
  {
    path: libraryPath("car-harnesses"),
    sections: [
      block(
        "Fit, and the practice before the highway",
        [
          checked("car-sleepypod", "B08JQQF9YX", "Sleepypod Clickit Sport harness (Medium)", "Checked product, on the Center for Pet Safety certified-harness list; that site rates this size for 45–90 lb. Follow the maker’s fit guide and check the chest measurement before you order."),
          checked("car-kurgo", "B0064ACNLO", "Kurgo Tru-Fit harness (Large)", "Checked product. The maker states it is crash tested. It is not on the Center for Pet Safety certified list."),
        ],
        ["travel", "harnesses-leashes"],
      ),
    ],
  },
  {
    path: libraryPath("bones-and-chews"),
    sections: [
      block(
        "Hard is the problem",
        [
          checked("chews-kong", "B0002DHNZA", "KONG Extreme (X-Large)", "Checked product, flexible rubber rather than a hard nylon bone or antler. Supervise, and replace it when chunks break off."),
          checked("chews-hurley", "B004A7X21I", "West Paw Hurley bone (Large)", "Checked product, a flexible rubber bone that floats. Supervise, and retire it when damaged."),
          checked("chews-goughnuts", "B0996YDBXX", "Goughnuts chew toy (Large)", "Checked product, firm rubber. Do the fingernail test, supervise, and follow the maker’s wear guidance."),
        ],
        ["chews"],
      ),
    ],
  },
  {
    path: libraryPath("large-breed-puppy-food"),
    sections: [
      block(
        "How the food is used",
        [
          checked("puppy-food-treats", "B000H0ZJIG", "Zuke’s Mini Naturals, peanut butter (16 oz)", "Checked product, a small soft training treat. Count treats in the day’s food. This is a treat, not a puppy food."),
        ],
        ["training", "food-puzzles"],
      ),
    ],
  },
  {
    path: libraryPath("fall-shedding"),
    sections: [
      block(
        "Brush before the winter mats",
        [
          checked("fall-rake", "B07P2N8HQH", "Maxpower Planet undercoat rake (Large)", "Checked product. Use it gently, on the body only."),
          checked("fall-deshed", "B07MZDTG76", "FURminator deShedding tool (Large)", "Checked product. Use it on a dry, brushed coat, not over mats, and not every day."),
          checked("fall-roller", "B00BAGTNAQ", "ChomChom roller", "Checked product, a reusable roller for pulling hair from fabric and carpet."),
        ],
        ["grooming", "cleanup"],
      ),
    ],
  },
  {
    path: libraryPath("spring-shedding"),
    sections: [
      block(
        "Daily, to the skin",
        [
          checked("spring-slicker", "B00ZGPI3OY", "Hertzko slicker brush", "Checked product. We have not used it on a Golden."),
          checked("spring-rake", "B07P2N8HQH", "Maxpower Planet undercoat rake (Large)", "Checked product. Use it gently, on the body only."),
          checked("spring-roller", "B00BAGTNAQ", "ChomChom roller", "Checked product, a reusable roller for pulling hair from fabric and carpet."),
        ],
        ["grooming", "cleanup"],
      ),
    ],
  },
  {
    path: libraryPath("puppy-proofing"),
    sections: [
      block(
        "Look at the room from puppy height",
        [
          checked("proof-regalo", "B001OC5UNA", "Regalo baby gate (36 in)", "Checked product, a 36-inch gate. For stairs, use a gate that is bolted to the wall."),
          checked("proof-cumbor", "B0GG92XCQT", "Cumbor dog gate (36 in)", "Checked product, a tall wide gate for big doorways. For stairs, use a gate that is bolted to the wall."),
        ],
        ["crates-gates", "chews"],
      ),
    ],
  },
  {
    path: libraryPath("supplements"),
    sections: [
      block(
        "A veterinarian can add one. A forum should not.",
        [
          checked("supp-cosequin", "B003ULL1NQ", "Nutramax Cosequin (132 ct)", "Checked product, a joint supplement. Ask your vet before starting; it is a supplement, not a treatment."),
          checked("supp-dasuquin", "B0081KTPQQ", "Nutramax Dasuquin (Large)", "Checked product, formulated for large dogs. Ask your vet before starting."),
        ],
        ["senior"],
      ),
    ],
  },
  {
    path: libraryPath("nail-trims"),
    sections: [
      block(
        "A little, then stop",
        [
          checked("nails-grinder", "B07W85ZPL1", "Casfuy nail grinder", "Checked product, a quiet 2-speed grinder for shortening nails gradually. Introduce it slowly, with treats."),
        ],
        ["grooming"],
      ),
    ],
  },
  {
    path: libraryPath("meal-size-and-bowls"),
    sections: [
      block(
        "The size of the meal is part of the risk conversation",
        [
          checked("meal-slobowl", "B0787KPCPX", "Outward Hound Slo Bowl (Large)", "Checked product, a slow feeder that sits on the floor. It can help a dog who gulps. It is not a guarantee against bloat, and we have not tested it."),
        ],
        ["food-puzzles"],
      ),
    ],
  },
  {
    path: libraryPath("feeding-by-life-stage"),
    sections: [
      block(
        "Adult years: lean is the goal",
        [
          checked("stage-treats", "B000H0ZJIG", "Zuke’s Mini Naturals, peanut butter (16 oz)", "Checked product, a small soft training treat. Count treats in the day’s food."),
          checked("stage-slobowl", "B0787KPCPX", "Outward Hound Slo Bowl (Large)", "Checked product, a slow feeder for a dog who gulps. It sits on the floor."),
        ],
        ["food-puzzles", "training"],
      ),
    ],
  },
  {
    path: libraryPath("dental-chews-and-brushing"),
    sections: [
      block(
        "What a chew is allowed to be",
        [
          checked("dental-kong", "B0002DHNZA", "KONG Extreme (X-Large)", "Checked product, flexible rubber rather than a hard nylon bone or antler. It is a chew, not a dental product. Brushing is the job. Supervise, and replace it when chunks break off."),
          checked("dental-hurley", "B004A7X21I", "West Paw Hurley bone (Large)", "Checked product, a flexible rubber bone. It is a chew, not a dental product. Supervise, and retire it when damaged."),
        ],
        ["chews", "grooming"],
      ),
    ],
  },
  {
    path: libraryPath("best-toys-for-golden-retrievers"),
    sections: [
      block(
        "Fetch: rubber balls, discs, and floating bumpers",
        [
          checked("toys-launcher", "B00006IX59", "Chuckit! Classic ball launcher (26 in)", "Checked product. It comes with a medium ball; any ball you use should be too big for your Golden to swallow."),
          checked("toys-disc", "B008ESY894", "Chuckit! Paraflight flying disc (Large)", "Checked product, a floating disc made for dogs. Throw it low, and do not let the dog chew it apart."),
          checked("toys-bumper", "B00CI50LSQ", "Chuckit! Amphibious Tumble Bumper (Large)", "Checked product, a floating retrieve for water play. Supervise swimming."),
        ],
        ["toys"],
      ),
      block(
        "Tug: a game you play together",
        [
          checked("toys-rope", "B0017JDGZO", "Mammoth rope tug (Large)", "Checked product. Play tug together, then put it away. Throw it away when it frays."),
        ],
        ["toys"],
      ),
      block(
        "Chew toys: flexible rubber, not the hardest thing on the shelf",
        [
          checked("toys-kong", "B0002DHNZA", "KONG Extreme (X-Large)", "Checked product, durable natural rubber. Supervise, and replace it when chunks break off."),
          checked("toys-hurley", "B004A7X21I", "West Paw Hurley bone (Large)", "Checked product, a flexible rubber bone that floats. Supervise, and retire it when damaged."),
          checked("toys-goughnuts", "B0996YDBXX", "Goughnuts tug toy (Large)", "Checked product, a heavy-duty rubber tug for strong chewers. Supervise."),
          checked("toys-bully", "B07NLD18RW", "Natural Farm bully sticks (6 in, 25 count)", "Checked product, an edible chew. Count it in the day’s food, supervise, and take away the last small piece."),
        ],
        ["chews", "toys"],
      ),
    ],
  },
  {
    path: libraryPath("best-puzzle-toys-for-golden-retrievers"),
    sections: [
      block(
        "The main types, and what each one asks of the dog",
        [
          checked("puzzle-toppl", "B00N54E9MI", "West Paw Toppl (Large)", "Checked product, a stuffable rubber toy. Frozen fillings last longer."),
          checked("puzzle-pupsicle", "B0C15QKM3X", "WOOF Pupsicle (Large)", "Checked product, a refillable treat ball for dogs 25–75 lb. Supervise."),
          checked("puzzle-lickmat", "B09FPTDBRZ", "LUKITO lick mat (Large)", "Checked product, a lick mat with suction cups. Handy during baths and nail trims."),
          checked("puzzle-snuffle", "B097DT9C11", "HOPET snuffle mat (Large)", "Checked product, a 28-inch snuffle mat. Supervise so the fabric is not chewed or swallowed."),
          checked("puzzle-brick", "B0711Y9XTF", "Nina Ottosson Dog Brick puzzle", "Checked product, a sliding-block treat puzzle. Supervise, and remove pieces if your dog chews them."),
        ],
        ["food-puzzles"],
      ),
    ],
  },
  {
    path: libraryPath("best-shampoo-for-golden-retrievers"),
    sections: [
      block(
        "Shampoo types, and when each one fits",
        [
          checked("shampoo-wahl", "B005CUTWDE", "Wahl Dry Skin & Itch Relief shampoo (24 oz)", "Checked product, an itch-relief shampoo for dogs. It is not a medicine. If your Golden itches, ask your vet which shampoo to use."),
        ],
        ["grooming"],
      ),
    ],
  },
  {
    path: libraryPath("best-ear-cleaner-for-golden-retrievers"),
    sections: [
      block(
        "What to look for in an ear cleaner",
        [
          checked("ear-epiotic", "B0056EAKUA", "Virbac Epiotic ear cleanser (4 oz)", "Checked product, a neutral-pH ear cleanser. Ask your vet before cleaning ears that may be infected."),
        ],
        ["grooming"],
      ),
    ],
  },
  {
    path: libraryPath("golden-retriever-licking-paws"),
    sections: [
      block(
        "What you can do at home while you find the cause",
        [
          checked("lick-socks", "B0BHKN1G9C", "DOK TigerToes grip socks (Large)", "Checked product, non-slip socks whose listing mentions licking. A sock covers a paw; it does not treat the cause. Use one only as your vet advises."),
        ],
        ["senior"],
      ),
    ],
  },
  {
    path: libraryPath("golden-retriever-hair-on-clothes"),
    sections: [
      block(
        "Tools that help with clothes and fabric",
        [
          checked("hair-chomchom", "B00BAGTNAQ", "ChomChom Roller pet hair remover", "Checked product, a reusable roller for pet hair on fabric."),
          checked("hair-brush", "B0042B4B3U", "Chemical Guys pet hair removal brush", "Checked product, a brush for pet hair on upholstery and carpet."),
          checked("hair-handvac", "B07CB6RBSP", "Bissell Pet Hair Eraser cordless hand vacuum", "Checked product, a handheld vacuum for furniture, stairs, and the car."),
        ],
        ["cleanup"],
      ),
      block(
        "Reduce the hair at the source",
        [
          checked("hair-slicker", "B000YIWVA0", "Coastal Pet Safari slicker brush (Large)", "Checked product, a self-cleaning slicker brush for regular brushing."),
          checked("hair-rake", "B07P2N8HQH", "Maxpower Planet undercoat rake (Large)", "Checked product. Use it gently, on the body only."),
        ],
        ["grooming"],
      ),
    ],
  },
  {
    path: libraryPath("golden-retriever-slipping-on-floors"),
    sections: [
      block(
        "Build a path with traction",
        [
          checked("slip-runner", "B0D89V1RX1", "Washable runner rug with non-slip backing (2x6)", "Checked product, a washable 2-by-6-foot runner. It is not sold as a dog product. Make sure it lies flat."),
        ],
        ["senior"],
      ),
      block(
        "Grip socks, boots, and toenail grips",
        [
          checked("slip-socks", "B0BHKN1G9C", "DOK TigerToes grip socks (Large)", "Checked product, non-slip socks for hardwood floors. Check the fit, and supervise a dog that chews socks."),
        ],
        ["senior"],
      ),
    ],
  },
  {
    path: libraryPath("best-cooling-mats-for-golden-retrievers"),
    sections: [
      block(
        "The main types of cooling mat",
        [
          checked("cool-mat-xl", "B0CR6G4DH2", "Cooling Mat 2.0 (XL, 44 x 32 in)", "Checked product, an extra-large cooling mat. A mat is a comfort, not heatstroke protection."),
          checked("cool-arf", "B0192CJM6Y", "Arf Pets cooling mat", "Checked product, a gel cooling pad. Supervise chewers."),
        ],
        ["cooling"],
      ),
      block(
        "Other ways to cool off",
        [
          checked("cool-pool", "B01I3DIWDM", "Jasonwell foldable dog pool (48 in)", "Checked product, a foldable pool. Supervise, and keep it in the shade."),
        ],
        ["cooling"],
      ),
    ],
  },
  {
    path: libraryPath("best-boots-for-golden-retrievers"),
    sections: [
      block(
        "Boots we checked on Amazon",
        [
          checked("boots-ruffwear", "B0H135WS17", "Ruffwear Polar Trex winter boots (pair, 2 boots)", "Checked product, a cold-weather boot. It is sold as a pair, so buy two pairs for four feet, and check the size options."),
          checked("boots-dcoagt", "B0B82JN4YZ", "DcOaGt dog shoes for large dogs (set of 4)", "Checked product, a set of four anti-slip boots. Measure paw width and use the listing's size chart."),
          checked("boots-4pc", "B0C9Y2TH9Y", "Dog boots for large dogs (4 pieces)", "Checked product, a set of four. The size shown on the listing was for small dogs, so choose a larger size from the chart for an adult Golden."),
        ],
        ["grooming"],
      ),
    ],
  },
  {
    path: libraryPath("best-travel-crate-for-golden-retriever"),
    sections: [
      block(
        "Travel crates we checked on Amazon",
        [
          checked("travel-midwest-suv", "B000ZM1ENU", "MidWest Solutions Series SUV crate (Large, up to 90 lb)", "Checked product, a folding metal crate for SUVs and vans. It is narrow, so check your Golden can turn around. Secure it in the vehicle."),
          checked("travel-sky-kennel", "B003E6YYYK", "Petmate Sky Kennel (40 in, 70-90 lb)", "Checked product, a rigid plastic kennel. Check airline rules separately before flying."),
          checked("travel-basecamp", "B0HLMYT1KK", "Petmate Basecamp kennel (40 in, 70-90 lb)", "Checked product, a hard kennel with tie-down cleats. Measure your dog against it."),
          checked("travel-soft-xl", "B0722L46DF", "Amazon Basics folding soft crate (XL 42 in)", "Checked product, a light soft-sided crate for trips and hotels. It is less rigid than a hard kennel."),
        ],
        ["travel"],
      ),
    ],
  },
  {
    path: libraryPath("best-water-fountain-for-golden-retriever"),
    sections: [
      block(
        "Fountains we checked on Amazon",
        [
          checked("fountain-18l", "B0GLXY63V6", "Extra large dog water fountain (4.76 gal)", "Checked product, a large-capacity fountain. Clean it daily."),
          checked("fountain-42gal", "B0H2VFVR9C", "Extra large stainless steel fountain (4.2 gal)", "Checked product, stainless steel. Clean it daily."),
          checked("fountain-34gal", "B0DHXFJLLK", "Stainless steel dog fountain for large dogs (3.4 gal)", "Checked product, stainless steel with a water level window. Clean it daily."),
          checked("fountain-petnf", "B0GQGDHNWG", "PETNF stainless steel fountain (2.6 gal)", "Checked product, stainless steel with a wide drinking area. Clean it daily."),
        ],
        ["travel"],
      ),
    ],
  },
  {
    path: libraryPath("best-paw-balm-for-golden-retrievers"),
    sections: [
      block(
        "Paw balms we checked on Amazon",
        [
          checked("balm-ndc", "B07C7Y6CF7", "Natural Dog Company Paw Soother (1 oz)", "Checked product, a paw balm for dry, cracked pads. Not for cuts or infections."),
          checked("balm-bodhi", "B071GZBRFX", "Bodhi Dog paw balm (2 oz)", "Checked product, described as lick safe. Not for cuts or infections."),
          checked("balm-stick", "B0BCC95CKK", "Dog paw balm stick (2 oz)", "Checked product, a stick format described as lick safe. Not for cuts or infections."),
          checked("balm-petpost", "B07FJ77C12", "Petpost paw balm (0.64 oz)", "Checked product, a small paw balm. Not for cuts or infections."),
        ],
        ["grooming"],
      ),
    ],
  },
  {
    path: libraryPath("best-dematting-tool-for-golden-retrievers"),
    sections: [
      block(
        "Dematting tools we checked on Amazon",
        [
          checked("demat-coastal", "B0002ARR2W", "Coastal Pet Safari de-matting comb", "Checked product, a serrated comb for medium to long coats. Use gently, away from the skin."),
          checked("demat-gopets", "B00OIOB90E", "GoPets dematting comb with 2 sided rake", "Checked product, a two-sided dematting comb. Use gently, away from the skin."),
          checked("demat-spray", "B079C4719B", "Chris Christensen Ice on Ice dematting spray", "Checked product, a conditioning spray used alongside a comb."),
          checked("demat-rake", "B07P2N8HQH", "Maxpower Planet undercoat rake (Large)", "Checked product, for loose undercoat on the body. Use it gently, not to tear through tight mats."),
        ],
        ["grooming"],
      ),
    ],
  },
  {
    path: libraryPath("golden-retriever-destructive-chewing"),
    sections: [
      block(
        "Chews and toys we checked on Amazon",
        [
          checked("chew-kong", "B0002DHNZA", "KONG Extreme (X-Large)", "Checked product, a durable rubber chew that can be stuffed. Supervise."),
          checked("chew-toppl", "B00N54E9MI", "West Paw Toppl (Large)", "Checked product, a stuffable rubber toy. Freezing the filling makes it last longer."),
          checked("chew-goughnuts", "B0996YDBXX", "Goughnuts chew toy (Large)", "Checked product, a tough rubber chew for strong chewers. Supervise."),
          checked("chew-bully", "B07NLD18RW", "Natural Farm bully sticks (6 in)", "Checked product, an edible chew. Supervise, and take it away when it gets small enough to swallow."),
          checked("chew-lickmat", "B09FPTDBRZ", "LUKITO lick mat (Large)", "Checked product, a lick mat. Supervise so it is not chewed apart."),
        ],
        ["chews", "food-puzzles"],
      ),
    ],
  },
  {
    path: libraryPath("best-dog-stairs-for-golden-retrievers"),
    sections: [
      block(
        "Dog stairs to look for on Amazon",
        [
          search("stairs-large", "dog stairs for large dogs", "Dog stairs for large dogs", "Search, not a checked product. Look for deep, non-slip steps, enough width for a Golden, and a weight rating above your dog's weight."),
          search("stairs-bed", "dog stairs for bed", "Dog stairs for the bed", "Search, not a checked product. Measure from the floor to the top of the bed first."),
        ],
        ["senior"],
      ),
    ],
  },
  {
    path: libraryPath("best-nail-grinder-for-golden-retrievers"),
    sections: [
      block(
        "Nail grinders we checked on Amazon",
        [
          checked("grinder-casfuy", "B07W85ZPL1", "Casfuy nail grinder", "Checked product, a quiet 2-speed grinder for shortening nails gradually. Introduce it slowly, with treats."),
        ],
        ["grooming"],
      ),
    ],
  },
  {
    path: libraryPath("best-treats-for-golden-retrievers"),
    sections: [
      block(
        "Training treats we checked on Amazon",
        [
          checked("best-treats-zukes", "B000H0ZJIG", "Zuke's Mini Naturals, peanut butter (16 oz)", "Checked product, a small soft training treat. Count treats in the day's food."),
          checked("best-treats-pouch", "B0CQQF67P1", "heouvo treat pouch (1.67 cup)", "Checked product, a magnetic treat pouch with a clicker."),
        ],
        ["training"],
      ),
    ],
  },
  {
    path: libraryPath("best-recovery-suit-and-cone-for-golden-retrievers"),
    sections: [
      block(
        "Recovery suits and cones on Amazon",
        [
          search("recovery-suit", "dog recovery suit", "Dog recovery suits", "Search, not a checked product. Ask your vet whether a suit protects your dog's wound, and check the size chart."),
          search("recovery-cone", "dog cone large", "Dog cones", "Search, not a checked product. The cone should extend past the muzzle; ask your vet to check the fit."),
        ],
      ),
    ],
  },
  {
    path: libraryPath("best-collar-for-golden-retriever"),
    sections: [
      block(
        "Collars and harnesses on Amazon",
        [
          search("collar-puppy", "puppy dog collar", "Puppy collars", "Search, not a checked product. A collar that fits now, with room for an ID tag."),
          search("collar-large", "large dog collar", "Collars for large dogs", "Search, not a checked product. Measure the neck; two fingers should fit under the collar."),
          checked("collar-front-range", "B0CLB5H8MZ", "Ruffwear Front Range harness (Large/X-Large)", "Checked product, a harness option for a Golden that pulls. Choose by chest measurement."),
        ],
        ["harnesses-leashes"],
      ),
    ],
  },
  {
    path: libraryPath("best-raincoat-for-golden-retriever"),
    sections: [
      block(
        "Raincoats on Amazon",
        [
          search("raincoat-large", "dog raincoat for large dogs", "Raincoats for large dogs", "Search, not a checked product. Compare the size chart with your Golden's back length and chest."),
        ],
      ),
    ],
  },
  {
    path: libraryPath("best-dog-pool-for-golden-retrievers"),
    sections: [
      block(
        "Dog pools we checked on Amazon",
        [
          checked("pool-jasonwell", "B01I3DIWDM", "Jasonwell foldable dog pool (48 in)", "Checked product, a foldable pool. Supervise, and keep it in the shade."),
        ],
        ["cooling"],
      ),
    ],
  },
  {
    path: libraryPath("best-muzzle-for-golden-retriever"),
    sections: [
      block(
        "Muzzles on Amazon",
        [
          search("muzzle-basket", "basket muzzle for large dogs", "Basket muzzles for large dogs", "Search, not a checked product. Use the maker's size chart, and check that the dog can pant and take treats."),
        ],
      ),
    ],
  },
  {
    path: libraryPath("best-dog-grooming-kit-for-golden-retrievers"),
    sections: [
      block(
        "Grooming kit pieces we checked on Amazon",
        [
          checked("kit-slicker", "B000YIWVA0", "Coastal Pet Safari self-cleaning slicker brush (Large)", "Checked product, for feathering, ears, and britches."),
          checked("kit-rake", "B07P2N8HQH", "Maxpower Planet undercoat rake (Large)", "Checked product, for loose undercoat on the body. Use it gently, on the body only."),
          checked("kit-grinder", "B07W85ZPL1", "Casfuy nail grinder", "Checked product, a quiet 2-speed grinder for shortening nails gradually."),
          checked("kit-shampoo", "B005CUTWDE", "Wahl Dry Skin & Itch Relief shampoo (24 oz)", "Checked product, an itch-relief shampoo for dogs. It is not a medicine; ask your vet if your Golden itches."),
          checked("kit-ear", "B0056EAKUA", "Virbac Epiotic ear cleanser (4 oz)", "Checked product, a neutral-pH ear cleanser. Ask your vet before cleaning ears that may be infected."),
          search("kit-comb", "dog grooming comb", "Metal grooming combs", "Search, not a checked product. A metal comb with medium to wide teeth is on the AKC's Golden grooming list."),
          search("kit-toothbrush", "dog toothbrush", "Dog toothbrushes", "Search, not a checked product. Use toothpaste made for dogs, never human toothpaste."),
        ],
        ["grooming"],
      ),
    ],
  },
  {
    path: libraryPath("best-leash-for-golden-retriever"),
    sections: [
      block(
        "Leashes we checked on Amazon",
        [
          checked("best-leash-taglory", "B099WM7ZT7", "Taglory rope leash (6 ft)", "Checked product, a 6-foot rope leash with a padded handle. Not a retractable leash."),
          checked("best-leash-joytale", "B08574XLL8", "Joytale reflective leash (6 ft)", "Checked product, a reflective leash for evening walks."),
          checked("best-leash-longline", "B072MNCJ8K", "Hi Kiss training leash (30 ft)", "Checked product, a long line for recall practice. Use it with a harness, never a collar or headcollar."),
        ],
        ["harnesses-leashes"],
      ),
    ],
  },
  {
    path: libraryPath("golden-retriever-conditioner"),
    sections: [
      block(
        "Conditioners on Amazon",
        [
          search("conditioner-dog", "dog conditioner", "Conditioners for dogs", "Search, not a checked product. Choose a conditioner made for dogs, and rinse a rinse-out conditioner out."),
          search("conditioner-detangle", "dog detangling spray", "Detangling and conditioning sprays", "Search, not a checked product. Check whether the spray is meant to be left in or rinsed out."),
          checked("conditioner-ice", "B079C4719B", "Chris Christensen Ice on Ice conditioning spray", "Checked product, a conditioning spray listed to demat and detangle, used alongside a comb."),
        ],
        ["grooming"],
      ),
    ],
  },
  {
    path: libraryPath("best-chew-toys-for-golden-retrievers"),
    sections: [
      block(
        "Chew toys we checked on Amazon",
        [
          checked("best-chew-kong", "B0002DHNZA", "KONG Extreme (X-Large)", "Checked product, durable natural rubber that can be stuffed and frozen. Supervise, and replace it when chunks break off."),
          checked("best-chew-hurley", "B004A7X21I", "West Paw Hurley bone (Large)", "Checked product, a flexible rubber bone that floats. Supervise."),
          checked("best-chew-goughnuts", "B0996YDBXX", "Goughnuts chew toy (Large)", "Checked product, a heavy-duty rubber toy for strong chewers. Supervise."),
          checked("best-chew-toppl", "B00N54E9MI", "West Paw Toppl (Large)", "Checked product, a stuffable rubber toy. Frozen fillings last longer."),
          checked("best-chew-bully", "B07NLD18RW", "Natural Farm bully sticks (6 in)", "Checked product, an edible chew. Count it in the day's food, supervise, and take away the last small piece."),
        ],
        ["chews", "food-puzzles"],
      ),
    ],
  },
  {
    path: libraryPath("best-dog-toothpaste-and-toothbrush"),
    sections: [
      block(
        "Dog toothpaste and toothbrushes on Amazon",
        [
          search("best-dental-paste", "dog toothpaste", "Toothpaste made for dogs", "Search, not a checked product. Use toothpaste made for dogs, never human toothpaste."),
          search("best-dental-brush", "dog toothbrush", "Dog toothbrushes", "Search, not a checked product. Finger brushes and angled brushes are among the types vets describe."),
        ],
      ),
    ],
  },
  {
    path: libraryPath("best-dog-gate-for-large-dogs"),
    sections: [
      block(
        "Tall gates we checked on Amazon",
        [
          checked("best-gate-regalo", "B001OC5UNA", "Regalo extra-tall gate (36 in)", "Checked product, for standard doorways and hallways. For stairs, use a gate bolted to the wall."),
          checked("best-gate-cumbor", "B0GG92XCQT", "Cumbor dog gate (36 in)", "Checked product, for wide doorways and open-plan rooms. For stairs, use a gate bolted to the wall."),
          checked("best-gate-rise", "B0F2M4C28K", "Rise C1 pet gate (55 in)", "Checked product, very tall, for a jumper or a gate-hopping adolescent Golden."),
        ],
        ["crates-gates"],
      ),
    ],
  },
  {
    path: libraryPath("best-dog-crate-cover-for-golden-retrievers"),
    sections: [
      block(
        "Crate covers on Amazon",
        [
          search("crate-cover-42", "dog crate cover 42 inch", "Crate covers for a 42-inch crate", "Search, not a checked product. Match the cover to your crate’s length, width, and height."),
          search("crate-cover-chewers", "dog crate cover for chewers", "Crate covers for chewers", "Search, not a checked product. Remove any cover your Golden pulls at or chews."),
        ],
        ["crates-gates"],
      ),
    ],
  },
  {
    path: libraryPath("do-golden-retrievers-need-a-winter-coat"),
    sections: [
      block(
        "Dog winter coats on Amazon",
        [
          search("winter-coat-large", "dog winter coat large", "Winter coats for large dogs", "Search, not a checked product. Check the size chart against your Golden’s back length and chest."),
          search("winter-coat-harness", "dog winter coat with harness hole", "Winter coats that fit over a harness", "Search, not a checked product. The coat should not restrict walking, running, or play."),
        ],
      ),
    ],
  },
  {
    path: libraryPath("best-dog-nail-clippers-for-large-dogs"),
    sections: [
      block(
        "Dog nail clippers on Amazon",
        [
          search("clippers-large", "dog nail clippers for large dogs", "Nail clippers for large dogs", "Search, not a checked product. PetMD says larger dogs need stronger clippers for thick nails."),
          search("clippers-plier", "plier style dog nail clippers", "Plier-style nail clippers", "Search, not a checked product. Keep styptic powder nearby in case you cut the quick."),
          checked("clippers-grinder", "B07W85ZPL1", "Casfuy nail grinder", "Checked product, a quiet 2-speed grinder for shortening nails gradually. Introduce it slowly, with treats."),
        ],
        ["grooming"],
      ),
    ],
  },
];

export function amazonPlacementsFor(path: string): readonly AmazonSectionPlacement[] {
  return amazonPages.find((page) => page.path === path)?.sections.filter((section) => section.section) ?? [];
}

export function amazonFootSearches(path: string): readonly AmazonSearch[] {
  const foot = amazonPages.find((page) => page.path === path)?.sections.find((section) => section.section === "");
  return foot?.searches ?? [];
}

export function amazonLinkInventory() {
  return amazonPages.map((page) => ({
    path: page.path,
    links: page.sections.flatMap((section) =>
      section.searches.map((item) => ({
        section: section.section || null,
        label: item.label,
        keywords: item.keywords,
        href: amazonOfferUrl(item),
      })),
    ),
  }));
}

const ids = new Set<string>();
const knownPaths = new Set<string>([
  "/gear",
  "/memory-book",
  "/puppies",
  ...libraryArticles.map((article) => libraryPath(article.slug)),
  ...articles.map((article) => articlePath(article.slug)),
  ...puppyChapters.map((chapter) => puppyChapterPath(chapter.slug)),
  ...chapters.map((chapter) => chapterPath(chapter.slug)),
]);

const headingsByPath = new Map<string, string[]>([
  ...libraryArticles.map((article) => [libraryPath(article.slug), article.sections.map((section) => section.heading)] as const),
  ...articles.map((article) => [articlePath(article.slug), article.sections.map((section) => section.heading)] as const),
  ...puppyChapters.map((chapter) => [puppyChapterPath(chapter.slug), chapter.sections.map((section) => section.heading)] as const),
  ...chapters.map((chapter) => [chapterPath(chapter.slug), chapter.sections.map((section) => section.heading)] as const),
]);

for (const page of amazonPages) {
  if (!knownPaths.has(page.path)) {
    throw new Error(`Amazon links point at an unknown page: ${page.path}`);
  }
  if (page.sections.length === 0) {
    throw new Error(`Amazon page has no sections: ${page.path}`);
  }
  const headings = headingsByPath.get(page.path);
  const seenSections = new Set<string>();
  for (const section of page.sections) {
    if (seenSections.has(section.section)) {
      throw new Error(`Duplicate Amazon section on ${page.path}: ${section.section}`);
    }
    seenSections.add(section.section);
    if (section.section && headings && !headings.includes(section.section)) {
      throw new Error(`Amazon section not found on ${page.path}: ${section.section}`);
    }
    if (!section.section && headings) {
      throw new Error(`Amazon foot box used on a sectioned page: ${page.path}`);
    }
    if (section.searches.length === 0) {
      throw new Error(`Empty Amazon box on ${page.path}`);
    }
    for (const categoryId of section.categories ?? []) {
      if (!amazonPickCategories.some((category) => category.id === categoryId)) {
        throw new Error(`Unknown Amazon category on ${page.path}: ${categoryId}`);
      }
    }
    for (const item of section.searches) {
      if (ids.has(item.id)) throw new Error(`Duplicate Amazon search id: ${item.id}`);
      ids.add(item.id);
      if (!item.label.trim() || !item.note.trim()) throw new Error(`Amazon search ${item.id} needs a label and a note.`);
      const href = amazonOfferUrl(item);
      const url = new URL(href);
      const tagged = url.searchParams.get("tag") === "goldenchronic-20" && url.hostname === "www.amazon.com";
      const searchOk = !item.asin && url.pathname === "/s";
      const productOk = Boolean(item.asin) && url.pathname === `/dp/${item.asin}`;
      if (!tagged || (!searchOk && !productOk)) {
        throw new Error(`Malformed Amazon URL for ${item.id}: ${href}`);
      }
      if (item.asin && !amazonPicks.some((pick) => pick.asin === item.asin)) {
        throw new Error(`Amazon link ${item.id} uses an ASIN that is not on the checked list: ${item.asin}`);
      }
      if (item.asin) amazonProductUrl(item.asin);
    }
  }
}
