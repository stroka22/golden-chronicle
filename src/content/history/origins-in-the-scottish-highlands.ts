import { sources } from "@/content/sources";
import type { HistoryPage } from "@/content/types";

export const originsInTheScottishHighlands: HistoryPage = {
  slug: "origins-in-the-scottish-highlands",
  title: "Origins in the Scottish Highlands",
  summary:
    "How the Golden Retriever began at Guisachan: Sir Dudley Coutts Marjoribanks, the yellow wavy-coated retriever Nous, the Tweed Water Spaniel Belle, and the litter of four yellow puppies born in 1868.",
  era: "1835–1894",
  reviewed: "2026-12-06",
  readingMinutes: 4,
  image: {
    src: "/history/nous-guisachan-1870s.jpg",
    alt: "Nous, a yellow wavy-coated retriever, sitting with a Guisachan gamekeeper outdoors in the 1870s.",
    credit:
      "Nous, the foundation sire, seated at Guisachan with a gamekeeper in the 1870s. The photograph appeared in Hutchinson’s Dog Encyclopedia.",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Nous_sitting_with_keeper.jpg",
    sourceLabel: "Wikimedia Commons",
    license: "Public domain (PD-old)",
  },
  sections: [
    {
      heading: "A breed made in the Highlands",
      paragraphs: [
        "The Golden Retriever was developed in the Scottish Highlands in the nineteenth century by Sir Dudley Coutts Marjoribanks, who was later created the first Baron Tweedmouth. The American Kennel Club (AKC) calls him “the most important name in the early history of the Golden Retriever,” a sportsman who developed the breed at his Guisachan estate during the reign of Queen Victoria.",
        "Guisachan (the AKC gives the pronunciation “Gooeesicun”) stood near the village of Tomich in Inverness-shire, Scotland. Marjoribanks bought the estate in 1854, and from there he kept the kennel records that would later prove the breed’s true ancestry. He was born in 1820, was created Baron Tweedmouth in 1881, and died in 1894.",
      ],
    },
    {
      heading: "The stud book that settled the story",
      paragraphs: [
        "What makes the Golden’s origins unusually well documented is a stud book. The AKC notes that the most complete records of the breed’s development are the record books kept from 1835 until about 1890 by the gamekeepers at Lord Tweedmouth’s Guisachan estate at Inverness-shire. The Golden Retriever Club of America (GRCA) confirms that Marjoribanks “kept a studbook from 1835 onwards” recording his setters, pointers, greyhounds, and spaniels.",
        "Those records were made public in 1952, when Marjoribanks’s great-nephew, the sixth Earl of Ilchester, published the material in Country Life magazine. His article, “Origin of the Yellow Retriever,” gave factual confirmation to the family stories and laid to rest the older, romantic tale that the breed came from Russian circus dogs. The stud book still survives and is kept in the library of the Kennel Club in London (per Wikipedia).",
      ],
    },
    {
      heading: "Nous, the first yellow retriever",
      paragraphs: [
        "The foundation sire was a yellow wavy-coated retriever named Nous. The stud book records that he was “Lord Chichester’s breed. June, 1864, purchd. At Brighton.” He was the only yellow puppy in an otherwise black litter of wavy-coated retrievers. The Earl of Ilchester wrote, “Everyone, I think, agrees that Nous was yellow, and that he was the first” of the yellow breed at Guisachan. (The name “Nous” means wisdom.)",
        "An earlier story had Nous bought from a travelling circus, and later from a cobbler, and even traced to dogs from the Caucasus. The stud book shows none of this held: Nous was already at Guisachan years before the supposed 1868 circus purchase, and no Russian dog ever entered the Guisachan pedigrees. As Ilchester put it, “So, clearly, Russian dogs can be dismissed from the problem for good and all.”",
      ],
    },
    {
      heading: "Belle, a Tweed Water Spaniel",
      paragraphs: [
        "The foundation dam was Belle, a Tweed Water Spaniel given to Marjoribanks by his relative David Robertson of Ladykirk, on the River Tweed along the Border country. The stud book records her as “1863, Ladykirk breed,” and she was the second Tweed Spaniel to appear in the kennel records; the first had died young.",
        "The Tweed Water Spaniel is now an extinct breed, a light-liver, spaniel-like water dog of the Scottish Borders, prized by fishermen and wildfowlers for its swimming, nose, and willingness to work. Ilchester quoted a loose sheet in Marjoribanks’s own handwriting that began with the line “Cowslip, by Nous, out of Belle” and went on to name the dogs as Tweed water spaniels, making plain that both Tweed and Belle were Tweed Water Spaniels.",
      ],
    },
    {
      heading: "The litter of 1868",
      paragraphs: [
        "In June 1868, Nous and Belle were mated and produced four yellow puppies: Primrose, Cowslip, Crocus, and Ada. Marjoribanks kept two, Cowslip and Primrose, gave Crocus to his son Edward Marjoribanks, and gave Ada to his nephew, the father of the Earl of Ilchester. From these four puppies every Golden Retriever is descended.",
        "From there the breeding was careful linebreeding, with a second Tweed Spaniel brought in to keep the line strong, an occasional outcross to black wavy- or flat-coated retrievers, a red setter to enrich colour and scent, and, later in the programme, a sandy-coloured bloodhound for tracking. The result was a medium-sized, golden-coated gundog of gentle temperament, keen nose, and great love of water — the dog we recognize today.",
      ],
    },
  ],
  sources: [sources.grcaOriginYellow, sources.grcaEarlyAncestors, sources.akcGolden, sources.wikipediaGolden],
  links: [
    {
      href: "/history/recognition-in-britain",
      label: "Recognition in Britain",
      description: "How the yellow retrievers of Guisachan became a recognised breed in Britain.",
    },
    {
      href: "/history/guisachan-gatherings",
      label: "Guisachan gatherings",
      description: "The festivals that bring hundreds of Goldens back to the breed’s birthplace.",
    },
  ],
};
