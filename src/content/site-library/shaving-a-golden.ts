import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const shavingAGolden: LibraryArticle = {
  slug: "shaving-a-golden",
  title: "Why shaving a Golden is not routine care",
  description:
    "What the AKC’s chief veterinarian says a double coat does in the heat, and the two situations groomers and veterinarians actually name as reasons to clip.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["grooming-and-shedding", "how-often-to-brush", "summer-heat", "hot-spots"],
  sources: [s.akcShave, s.akcDoubleCoat, s.akcGrooming],
  faqs: [
    {
      question: "Will shaving a Golden keep them cooler?",
      answer:
        "The AKC’s chief veterinarian, Dr. Jerry Klein, says the coat is insulation. Shaving it to reduce shedding or to cool the dog removes that layer, can make heatstroke more likely, and can damage follicles so the hair grows back wrong. Dogs cool mainly by panting and by limited sweating through the pads, not by bare skin the way people do.",
    },
    {
      question: "Will shaving stop the shedding?",
      answer:
        "No. The AKC’s double-coat articles say shaving does not eliminate shedding. It cuts the guard hairs that shade the skin and the undercoat that insulates. The shed is managed with a pin brush, especially when the undercoat is blowing.",
    },
    {
      question: "When is clipping actually appropriate?",
      answer:
        "Groomers quoted by the AKC name two situations: the dog needs the coat clipped for surgery, or mats are so severe that they cannot be brushed out safely and the skin cannot dry. A veterinarian may also clip a local area to treat skin disease. A whole-body summer shave for convenience is not on that list.",
    },
    {
      question: "Can I trim the feathering?",
      answer:
        "The AKC Golden grooming article says not to clip the feathers under the body, legs, and tail if you want the coat’s purpose. For a pet who is not shown, it says thinning shears can tidy those areas. That is a trim. It is not a shaved torso. Feet between the pads are a separate, small job so the dog can feel the ground.",
    },
  ],
  sections: [
    {
      heading: "The coat is the cooling system’s partner",
      paragraphs: [
        "A Golden’s double coat has a soft undercoat and a harsher outer coat. The AKC standard asks for that coat to be dense and water-repellent. In summer the dog sheds much of the undercoat. What remains, the AKC’s shaving article explains, traps a layer of air and the outer coat shades the skin. Dr. Jerry Klein, the AKC’s chief veterinary officer, says the coat acts as insulation. Shaving it to cut shedding or to keep the dog cool removes that insulation, makes heatstroke more likely, and can cause poor regrowth and follicle damage. He also says the fur protects against sunburn and lowers the chance of skin damage from the sun.",
        "Dogs do not cool the way people do. The same AKC pages say they pant, and they sweat in a limited way through the pads. A naked back is not a radiator. It is skin that can burn. The summer-heat article is how to keep a coated Golden safe: time of day, water, shade, and no parked car. The razor is not on that list.",
      ],
      links: [
        { href: "/library/do-golden-retrievers-need-a-winter-coat", label: "Do Golden Retrievers need a winter coat?" },
        { href: "/library/golden-retriever-haircut", label: "Golden Retriever haircut styles" },
        { href: "/library/summer-heat", label: "Summer heat and Golden Retrievers" },
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
      ],
    },
    {
      heading: "What grows back is often the wrong coat",
      paragraphs: [
        "The AKC’s double-coat articles describe the regrowth problem. Undercoat and guard hairs do not return at the same speed. After a shave, the undercoat can outpace the topcoat. The jacket that should shed water and block burrs comes back patchy, sometimes a different texture and color. Shaving also does not stop the shed. Short dead hairs still fall out. They are just harder to brush and easier to miss until the skin is in trouble.",
        "Without the outer coat, the AKC notes more sunburn, more exposure to fleas and ticks, dry skin, and ingrown hairs. A Golden who already fights ear and skin disease does not need a new way to irritate the skin. Brushing, which lifts dead undercoat and lets air move, is the hot-weather grooming step Klein’s article recommends, along with baths that keep the dog clean. The brushing article is the weekly and daily rhythm.",
      ],
      links: [
        { href: "/library/how-often-to-brush", label: "How often to brush a Golden Retriever" },
        { href: "/library/how-often-to-bathe", label: "How often to bathe a Golden Retriever" },
        { href: "/library/shedding-season", label: "Shedding season and blowing coat" },
      ],
    },
    {
      heading: "The exceptions are medical, and they are local when they can be",
      paragraphs: [
        "Teri Becker DiMarino, quoted by the AKC, names two reasons she will shave: surgery, or mats so severe that a groomer cannot brush them out safely. Another groomer quoted on the double-coat page says the same thing in coat language: do not shave unless tangles are so thick the skin cannot dry. A veterinarian clipping a hot spot, a surgical site, or a patch of infected skin is treating a lesion. That is not a request to take the dog down to the skin from neck to tail.",
        "If a mat is already against the skin, do not attack it with scissors. Ask the clinic or a groomer. A one-time clip of a ruined coat can be the least bad option. Tell them you want as much guard hair saved as safety allows, and then change the brushing habit so the next summer is a brush and not a shave. Convenience, a wish for less vacuuming, or a heat wave are not the indications those sources give.",
      ],
      links: [
        { href: "/library/hot-spots", label: "Hot spots" },
        { href: "/library/allergies-and-itchy-skin", label: "Allergies and itchy skin" },
      ],
    },
  ],
};
