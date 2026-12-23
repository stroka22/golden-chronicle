import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const tickSeason: LibraryArticle = {
  slug: "tick-season",
  title: "Tick season and Golden Retrievers",
  description:
    "Why the CDC and the Companion Animal Parasite Council talk about year-round prevention, and how a Golden’s coat hides the tick you meant to find.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["summer-heat", "exercise-needs", "grooming-and-shedding", "common-health-issues"],
  sources: [s.cdcTicks, s.capcTicks],
  faqs: [
    {
      question: "Is tick prevention only a summer product?",
      answer:
        "The Companion Animal Parasite Council recommends year-round tick control for all dogs, for life. It says seasonal use often starts after ticks are already active, and that the brown dog tick can infest homes in any month. Spring and summer can be heavier outdoors. That is a reason to be more careful then, not a reason to skip the rest of the year.",
    },
    {
      question: "Can my Golden bring ticks into the house?",
      answer:
        "Yes. The CDC says pets carry ticks indoors, where the ticks may bite people, and that the brown dog tick is unusual because it can live inside homes and kennels. A daily check protects the dog and the people. Long, darker fur, which a Golden has in the feathering, makes ticks harder to see.",
    },
    {
      question: "Is there a vaccine that replaces a preventive?",
      answer:
        "No. The CDC says that except for Lyme disease in dogs, pets cannot be vaccinated against the tickborne diseases they can get, and that vaccines do not stop the dog from carrying ticks inside. Whether a Lyme vaccine fits your dog is a question for your veterinarian, alongside which preventive product fits your county. This page does not name a brand.",
    },
    {
      question: "When do signs show up after a bite?",
      answer:
        "The CDC says signs of tickborne disease may not appear for 7 to 21 days or longer. Watch appetite and behavior if you know a tick bit your dog, and call your veterinarian rather than waiting out a hunch. Remove a tick you find right away. If you have not been shown how, ask the clinic to show you instead of copying a home remedy.",
    },
  ],
  sections: [
    {
      heading: "“Season” is when people notice, not when ticks stop",
      paragraphs: [
        "Owners talk about tick season because spring and summer are when they find more ticks on a dog who has been in brush. The Companion Animal Parasite Council’s guideline is sterner. It recommends that all dogs be treated year round, throughout life, with tick-control products. The reasons are practical. Tick numbers swing by year, season, and place. The brown dog tick can infest a house or kennel in any month. Starting a product only after you have already seen ticks gives disease a head start, and it lets a home infestation establish. CAPC says ticks may still be found on a dog who is on a product when the yard is heavily infested. That is a reason to add environmental control, not a reason to decide the product is pointless and stop.",
        "The CDC’s pet page is the human half of the same fact. Dogs and cats pick up ticks outside. They can get sick. They can also carry ticks indoors, where those ticks bite people. The brown dog tick occurs across the United States and can live inside. A Golden who sleeps on the couch is a bus. The check is daily, especially after time outdoors.",
      ],
    },
    {
      heading: "A feathered coat is a hiding place",
      paragraphs: [
        "The CDC says ticks are hard to spot on long, dark fur. A Golden’s ears, chest, feathering, and the hair between the toes are exactly that kind of cover. Run your hands over the whole dog when you come in, not only the spot you can see in the light. Part the coat. Look where a collar or a harness sat. Grooming is a useful excuse for the same search. The grooming article is the brush. This is the reason to use your fingers too.",
        "If you find a tick attached, the CDC says to remove it right away. Do not paint it with nail polish, smother it, or twist it because a video said so. If no one has shown you a removal, call your veterinarian and ask them to do it or to teach you. Afterward, watch the dog. The CDC says signs of tickborne illness may wait 7 to 21 days or longer, and that a change in behavior or appetite after a known bite is a reason to call. Keep the tick if the clinic asks for it. Do not start an antibiotic from a leftover bottle.",
      ],
      links: [
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
      ],
    },
    {
      heading: "Products, vaccines, and the yard",
      paragraphs: [
        "The CDC says dogs are very susceptible to tick bites and tickborne disease, and that a vaccine exists for Lyme disease in dogs and not for the rest of the list. A vaccine does not stop the dog from bringing ticks home. Talk to your veterinarian about which diseases are in your area, whether a Lyme vaccine belongs in this dog’s plan, and which preventive they want you to use. This page will not name a brand or a dose. Cats in the house matter too: the CDC warns that cats are sensitive to some chemicals and that you should not put a dog product on a cat.",
        "CAPC’s outdoor advice is ordinary yard work with a purpose. Keep grass short. Remove brush and leaf litter. Limit ground cover that shelters the animals ticks feed on. Keep the dog on a leash or behind a fence so they are not roaming the heavy brush. In spring and summer, when outdoor numbers bloom, that leash matters more, not less. A trail walk is still a good walk. It ends with a check under a good light.",
      ],
      links: [
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
        { href: "/library/summer-heat", label: "Summer heat and Golden Retrievers" },
        { href: "/library/heartworm", label: "Heartworm disease" },
        { href: "/library/flea-and-tick-prevention", label: "Flea and tick prevention" },
      ],
    },
    {
      heading: "What this page will not pretend to diagnose",
      paragraphs: [
        "Limping, fever, a dog who will not eat, or a sudden change after a tick bite can be several diseases, and several things that are not tick diseases. The common-health overview is why a Golden’s limp is never “just a limp” until someone has looked. Bring the travel history. A dog who went from a city apartment to a weekend cabin has changed tick exposure even if your home county is quiet.",
        "Prevention is the part you can do without a diagnosis. The product your vet chose, used on the schedule they chose, all year. A check after the woods. A yard that is less friendly to ticks. None of that is a guarantee. It is the difference between hoping the season is short and doing the thing both the CDC and CAPC describe as routine.",
      ],
      links: [
        { href: "/library/common-health-issues", label: "Common health issues in Golden Retrievers" },
      ],
    },
  ],
};
