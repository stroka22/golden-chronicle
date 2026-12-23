import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const fleaAndTickPrevention: LibraryArticle = {
  slug: "flea-and-tick-prevention",
  title: "Flea and tick prevention",
  description:
    "Why CAPC wants flea and tick control all year, why one flea in the house is a household problem, and why the product comes from your veterinarian.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["tick-season", "heartworm", "hot-spots", "allergies-and-itchy-skin"],
  sources: [s.capcFleas, s.capcTicks, s.cdcTicks, s.ahsHeartworm],
  faqs: [
    {
      question: "Can we stop in winter?",
      answer:
        "The Companion Animal Parasite Council recommends year-round flea control for every dog, for life, and the same for ticks. Indoor carpets and the brown dog tick do not take the season off. Starting after you have already seen one is how a home infestation gets a head start.",
    },
    {
      question: "We have not seen a flea. Do we still need a product?",
      answer:
        "CAPC’s point is prevention of the population, not a reward for finding one. Allergic dogs can itch from a bite you never watched happen. The allergy article says one bite can set an allergic dog off. Your veterinarian decides whether this dog’s product is warranted. This page does not name a brand.",
    },
    {
      question: "The dog is treated and we still see fleas. Is the product fake?",
      answer:
        "CAPC says an established infestation can take several months to control, and that every pet in the home has to be treated. It also says label use sometimes looks like failure because of bathing, reinfestation, or expectations. Do not add a second pesticide on your own. Federal law, CAPC notes, prohibits extra-label use of these products. Call the clinic.",
    },
    {
      question: "Can the cat use the dog’s product?",
      answer:
        "No. The CDC warns that cats are sensitive to some of these chemicals and that a dog product should not go on a cat. The American Heartworm Society adds that some preventives cover heartworm only, and some also cover fleas, ticks, and intestinal worms. One veterinarian should choose the set for every animal in the house.",
    },
  ],
  sections: [
    {
      heading: "Two parasites, one appointment",
      paragraphs: [
        "Fleas and ticks are different animals with the same household instruction. The Companion Animal Parasite Council says all dogs should be on flea control year round, for life, to limit fleas on the pet and to keep a population from establishing in the home. Its tick guideline is the same shape: year-round control, because seasonal use often starts after ticks are already active and because the brown dog tick can live indoors in any month. The tick-season article is the longer version of the tick half. This page is the decision to stay on a product when you cannot see a bug.",
        "The American Heartworm Society notes that some prescriptions prevent heartworm alone, some add intestinal worms, and some also cover fleas, ticks, and mites. That is why the heartworm refill and the flea product should be one conversation. Buying a second chemical because the first one “seemed weak” is how dogs get double-dosed. Ask before you combine anything.",
      ],
      links: [
        { href: "/library/tick-season", label: "Tick season and year-round prevention" },
        { href: "/library/heartworm", label: "Heartworm disease" },
      ],
    },
    {
      heading: "Fleas are a house, not a dog",
      paragraphs: [
        "CAPC describes eggs that fall off the host, larvae that grow in carpets, under furniture, and along baseboards, and adults that start feeding as soon as they are on a pet. People in an infested home get bitten too. Once fleas are established, CAPC says control can take several months, and every pet in the home has to be treated. A Golden who “doesn’t go outside much” can still maintain the indoor cycle if a cat, a visiting dog, or last month’s yard did the introduction.",
        "Flea dirt, the dark specks in the coat, is digested blood. Finding it is a reason to call, not a reason to bathe the dog in a dish soap experiment and declare victory. Bathing on a schedule your veterinarian did not plan for can also be why a topical product looks like it failed. CAPC lists bathing and reinfestation among the reasons label use sometimes disappoints. Tell the clinic how often the dog swims.",
      ],
      links: [
        { href: "/library/how-often-to-bathe", label: "How often to bathe a Golden Retriever" },
        { href: "/library/hot-spots", label: "Hot spots" },
      ],
    },
    {
      heading: "Itch, cats, and what not to improvise",
      paragraphs: [
        "Flea allergy is one of the itches the hot-spot article covers, and the allergy article already says control matters even when you have not seen a flea. A dog who is raw at the tail base or the thighs in August needs an exam, not a stronger grocery-store spray. The CDC’s warning about cats is the other hard line: some dog products are dangerous on a cat. If both species share a couch, say so when the prescription is written.",
        "The product stays on the label schedule. Missed doses get a phone call, not a guess. Ticks you find still get removed, and the tick article explains why a preventive is not a reason to skip the check. None of this diagnoses Lyme disease or a skin infection. It keeps the ordinary parasites from becoming the reason the dog cannot sleep.",
      ],
      links: [
        { href: "/library/allergies-and-itchy-skin", label: "Allergies and itchy skin" },
        { href: "/library/summer-heat", label: "Summer heat and Golden Retrievers" },
      ],
    },
  ],
};
