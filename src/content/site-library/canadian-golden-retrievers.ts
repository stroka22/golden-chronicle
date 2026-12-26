import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const canadianGoldenRetrievers: LibraryArticle = {
  slug: "canadian-golden-retrievers",
  title: "Canadian Golden Retrievers",
  description:
    "Why the Golden Retriever Club of Canada says there is one breed, and why “Canadian” on a listing is not a variety or a health claim.",
  metaTitle: "Canadian Golden Retrievers: One Breed? · Golden Chronicle",
  metaDescription:
    "The Golden Retriever Club of Canada says there is one breed. Why “Canadian” on a listing is not a variety, a coat type, or a health claim.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-25",
  related: ["english-cream-golden-retrievers", "british-vs-american", "field-and-show-golden-retrievers", "choosing-a-breeder-or-rescue"],
  sources: [s.grccCream, s.grccStandard, s.akcStandard, s.grcaCoat],
  faqs: [
    {
      question: "Is a Canadian Golden a separate breed?",
      answer:
        "No. The Golden Retriever Club of Canada says there is one Golden Retriever breed. The Canadian Kennel Club standard describes that breed. “Canadian Golden,” like “English Cream,” is a phrase in ads. It is not a variety those standards create.",
    },
    {
      question: "Does Canada allow a lighter color than the AKC?",
      answer:
        "The Canadian standard, as this site already quotes it from the club, allows a lustrous golden from cream to the darkest gold. The AKC standard calls extremely pale body color undesirable and does not list it as a disqualification. A pale dog can be an ordinary Golden. The English Cream article is the longer color comparison, including the UK wording.",
    },
    {
      question: "Are dogs from Canada healthier?",
      answer:
        "The country is not a clearance. GRCA says coat color does not decide health. GRCC says the claim that cream dogs are healthier or longer-lived is not true. Ask for hips, elbows, eyes, and heart on the parents, whether the litter is in Ontario or Ohio.",
    },
    {
      question: "Does the puppy have to be born in Canada?",
      answer:
        "No. Listings use the word for color and for a story about lineage. GRCC has already said many pale dogs with English-sounding names are bred in North America or descend from imports from several countries. Ask where the parents live, and whether you can meet them.",
    },
  ],
  sections: [
    {
      heading: "A country is not a variety",
      paragraphs: [
        "The Golden Retriever Club of Canada says there is one breed, and that cream has always been inside the color range. The Canadian Kennel Club standard describes a lustrous golden from cream to the darkest gold. The AKC standard describes one breed as well, with extremely pale or extremely dark body color called undesirable rather than forbidden. None of those documents creates a “Canadian Golden Retriever” as a separate animal.",
        "Ads use the phrase the way they use “English Cream”: to suggest a lighter dog, a calmer house, and a special origin. The English Cream article already collected the club’s reply to the health and temperament claims. Color is not the measure of breeding quality. GRCA’s coat review says the same about retriever colors and health.",
        "If a listing says Canadian, ask what the seller means: the dog was born in Canada, the breeder is there, or the coat is a certain shade. Those are different claims, and none of them is a separate variety.",
      ],
      links: [
        { href: "/library/english-cream-golden-retrievers", label: "English Cream Golden Retrievers" },
        { href: "/library/british-vs-american", label: "British and American Golden Retrievers" },
      ],
    },
    {
      heading: "What to ask instead of where the adjective came from",
      paragraphs: [
        "Ask for the parents’ registered names and the hip, elbow, eye, and heart results you can look up. A pale dog from a careful Canadian breeder and a pale dog from a broker using the word “Canadian” are not the same purchase. The breeder article is the visit, the contract, and the records. The eye-clearance article is the form people skip because the coat was the selling point.",
        "Field and show lines exist in Canada as they do elsewhere. If the listing is really about a working style or a show style, read that article and then look at the parents. The country does not settle it.",
      ],
      links: [
        { href: "/library/choosing-a-breeder-or-rescue", label: "Choosing a breeder or a rescue" },
        { href: "/library/reading-an-eye-clearance", label: "Reading an eye clearance" },
        { href: "/library/field-and-show-golden-retrievers", label: "Field-bred and show-bred Goldens" },
      ],
    },
    {
      heading: "If you are importing",
      paragraphs: [
        "A dog who actually lives in Canada and will cross the border needs the official import rules for that direction of travel, plus a veterinarian who can sign the papers. This page will not summarize a customs rule that changes. The flying article is the same warning: read the government page for the route. A paler coat does not speed the paperwork.",
        "Meet the dog, or accept that you have not. Photos of cream puppies are the entire business model of some listings. The parents, the health forms, and a contract you can read first are the parts that are not a filter.",
      ],
      links: [
        { href: "/library/flying", label: "Flying with a Golden Retriever" },
        { href: "/history/arrival-in-north-america", label: "Arrival in North America" },
      ],
    },
  ],
};
