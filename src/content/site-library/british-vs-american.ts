import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const britishVsAmerican: LibraryArticle = {
  slug: "british-vs-american",
  title: "British and American Golden Retrievers",
  description:
    "What the Kennel Club and the AKC actually differ on, and why “type” is not a health ranking or a separate breed.",
  metaTitle: "English vs American Golden Retriever · Golden Chronicle",
  metaDescription:
    "English vs American Golden Retriever: what the Kennel Club and AKC standards actually differ on, and why “type” is not a health ranking.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-25",
  related: ["english-cream-golden-retrievers", "field-and-show-golden-retrievers", "canadian-golden-retrievers", "choosing-a-breeder-or-rescue"],
  sources: [s.akcStandard, s.kcGolden, s.grcaCoat],
  faqs: [
    {
      question: "Are British and American Goldens different breeds?",
      answer:
        "No. Both standards describe the Golden Retriever. “British type” and “American type” are breeder shorthand for looks, not varieties a kennel club registers separately. A dog does not become a different animal by crossing an ocean.",
    },
    {
      question: "What do the color rules actually say?",
      answer:
        "The AKC standard asks for a rich, lustrous golden of various shades and says a predominant color that is extremely pale or extremely dark is undesirable. It is not a disqualification. The Kennel Club standard allows any shade of gold or cream, and neither red nor mahogany. That is a real difference in the words. It is not a difference in the organs.",
    },
    {
      question: "Are British Goldens calmer or healthier?",
      answer:
        "GRCA’s coat-color review says none of the retriever coat colors decide health, soundness, or purpose. A lighter coat, which people often mean by “English,” is the English Cream article. Temperament and hips are not printed on the color. Ask for the health records, not the adjective.",
    },
    {
      question: "Is this the same split as field and show?",
      answer:
        "No. Field-bred and show-bred dogs are a working-style difference, and that article is the one to read. A show dog in Britain and a show dog in the United States can both be called a type. A field dog can be pale or dark. Do not stack the labels until you have seen the parents.",
    },
  ],
  sections: [
    {
      heading: "Two standards, one breed",
      paragraphs: [
        "The American Kennel Club and The Kennel Club in the United Kingdom each publish a Golden Retriever standard. They are not descriptions of two breeds. They are two registries’ words for the same job: a retrieving dog of a golden color, built to work. Breeders use “American” and “British” or “English” to point at the dogs they see in their own show rings: often a discussion of bone, coat length, and shade. Those are impressions. They are not measurements this page will invent.",
        "The color sentences are the part that is actually written down. The AKC wants a rich golden and calls extremely pale or extremely dark body color undesirable, without listing that shade as a disqualification. The Kennel Club allows any shade of gold or cream and excludes red and mahogany. A cream dog can be correct under one standard’s wording and merely undesirable under the other’s. The English Cream article is that marketing layer, which is thicker than either standard.",
        "Ask which standard the breeder is working toward, and look at the health results rather than the country adjective. Type is not a health ranking.",
      ],
      links: [
        { href: "/library/english-cream-golden-retrievers", label: "English Cream Golden Retrievers" },
        { href: "/history/origins-in-the-scottish-highlands", label: "Origins in the Scottish Highlands" },
      ],
    },
    {
      heading: "What the adjective does not buy",
      paragraphs: [
        "GRCA’s coat-color review says color does not decide health, soundness, or purpose. A “British” puppy whose parents have no hip, elbow, eye, or heart records is not a healthier puppy because of the word. The clearance articles are the records. The field-and-show article is the other split people confuse with this one: a working style versus a show style, which exists inside both countries.",
        "Importing a dog does not import a guarantee. Papers, quarantine, and a health certificate are logistics. They do not change the diseases in the breed. If a listing’s main claim is the country, ask for the parents’ registered names and look them up.",
      ],
      links: [
        { href: "/library/field-and-show-golden-retrievers", label: "Field-bred and show-bred Goldens" },
        { href: "/library/reading-an-eye-clearance", label: "Reading an eye clearance" },
        { href: "/library/choosing-a-breeder-or-rescue", label: "Choosing a breeder or a rescue" },
      ],
    },
    {
      heading: "How to look at the dog in front of you",
      paragraphs: [
        "Watch the parents move. Read the eye form, including cysts. Feel whether the coat is a double coat or a story. Ask what “type” means in that kennel, and then ask for the health papers that do not depend on the answer. A calm adult in the living room is a better predictor of the house you will live in than a national label.",
        "The history pages cover how the breed got from Scotland to North America. They are the place for Nous and Tweedmouth. This page is only the modern sales word, and the standards it is loosely pointing at.",
      ],
      links: [
        { href: "/history/arrival-in-north-america", label: "Arrival in North America" },
        { href: "/library/canadian-golden-retrievers", label: "Canadian Golden Retrievers" },
      ],
    },
  ],
};
