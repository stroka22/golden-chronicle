import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const vomitingAndDiarrhea: LibraryArticle = {
  slug: "vomiting-and-diarrhea",
  title: "Vomiting and diarrhea: when it is urgent",
  description:
    "Which stomach upsets AAHA treats as an emergency, and how to tell ordinary gastroenteritis from bloat or a puppy with parvo.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["puppy-diarrhea", "bloat-and-gdv", "common-poisons", "collapse-emergencies"],
  sources: [s.aahaEmergency],
  faqs: [
    {
      question: "One vomit and then he ate dinner. Do we go in?",
      answer:
        "A single episode in a bright adult who then eats and acts normally can be a note for the next visit. AAHA’s line is ongoing vomiting or diarrhea, several episodes in a short time, or severe diarrhea, especially with blood or other signs. When you are unsure, call. The clinic would rather hear about a dog who is fine than miss one who is not.",
    },
    {
      question: "There is blood. Is that automatically the emergency clinic?",
      answer:
        "AAHA says severe diarrhea, especially with blood or other signs, needs prompt care. A streak you are not sure about still deserves a same-day call. Do not wait overnight with a puppy, a senior, or a dog who is also lethargic.",
    },
    {
      question: "He is retching and his belly looks big. Is this the same problem?",
      answer:
        "No. Unproductive retching with a swollen, painful abdomen is the bloat article, and it is an emergency, not a stomach bug. Do not walk it off or offer food.",
    },
    {
      question: "Can I give a human anti-diarrheal?",
      answer:
        "No. AAHA and the rest of this site’s emergency pages say human medicines can be the wrong drug and, for some pain tablets, a life-threatening one. Do not induce vomiting unless a veterinarian tells you to. If you know the dog ate something, the poisons article has the phone numbers.",
    },
  ],
  sections: [
    {
      heading: "Occasional upset is common. Ongoing upset is not a plan.",
      paragraphs: [
        "AAHA’s emergency guide says occasional stomach upset is common, and that ongoing vomiting or diarrhea is a pet emergency. Left alone, those signs cause dehydration and weakness. The guide is specific about who is most at risk: puppies, kittens, and elderly pets. It also says that vomiting multiple times in a short period, or severe diarrhea, especially with blood or other signs, is a reason to seek prompt care.",
        "A Golden who ate grass and brought up one small pile, then asked for a walk, is not the dog in that paragraph. A Golden who vomits three times before noon, refuses water, or has diarrhea that will not stop is. Write down the times. Note blood, and whether the vomit is food, bile, or something that looks like coffee grounds. Bring a photo if the clinic asks. Do not start a leftover tablet from another illness.",
      ],
    },
    {
      heading: "The look-alikes that are not gastroenteritis",
      paragraphs: [
        "Unproductive retching, drooling, a bloated or painful abdomen, restlessness, or pale gums is the bloat and GDV article. AAHA lists sudden abdominal swelling, especially with weakness, pale gums, or retching, as its own emergency. Treating that dog as a dietary indiscretion is how families lose the hour that matters.",
        "A puppy with vomiting and diarrhea is the puppy-diarrhea article. Parvovirus is the disease that page is trying to keep you from waiting out. An adult who was normal at breakfast and is collapsed by dinner may be a poison, a foreign body, or something inside the abdomen, including the bleeding diseases in the hemangiosarcoma article. You will not sort those on the kitchen floor. The collapse article is the drive when you cannot tell.",
      ],
      links: [
        { href: "/library/golden-retriever-dry-heaving", label: "Golden Retriever dry heaving" },
        { href: "/library/golden-retriever-pooping-blood", label: "Golden Retriever pooping blood: red versus black stool" },
        { href: "/library/golden-retriever-constipated", label: "Golden Retriever constipated" },
        { href: "/library/bloat-and-gdv", label: "Bloat and GDV" },
        { href: "/library/puppy-diarrhea", label: "Diarrhea in a new Golden puppy" },
        { href: "/library/collapse-emergencies", label: "Bloat, heatstroke, and collapse" },
        { href: "/library/hemangiosarcoma", label: "Hemangiosarcoma in Golden Retrievers" },
      ],
    },
    {
      heading: "What to do on the way",
      paragraphs: [
        "Pull food. Offer water only if the dog is not vomiting it straight back and the clinic has not told you to withhold it. Call so they can tell you whether this is their afternoon slot or the emergency hospital. If you know what was eaten, bring the package. The poisons article lists the ASPCA Animal Poison Control Center and the Pet Poison Helpline. A fee may apply. Do not induce vomiting because a forum said to. Some substances do more harm on the way back up.",
        "After a simple upset that the clinic has already said can be watched, follow their written limits: which food, how much, and which signs mean you come back. A Golden who “seems better” and then gets a full dinner and a long fetch is how a mild day becomes a night visit. The holiday-foods article is the rich-meal version of the same stomach. Pancreatitis is a veterinary diagnosis. Vomiting after a fatty plate is still a call.",
      ],
      links: [
        { href: "/library/common-poisons", label: "Chocolate, xylitol, and other poisons" },
        { href: "/library/holiday-foods", label: "Holiday foods" },
        {
          href: "/library/golden-retriever-eating-grass",
          label: "Golden Retriever eating grass",
        },
        {
          href: "/library/golden-retriever-vomiting-yellow-bile",
          label: "Golden Retriever vomiting yellow bile or white foam",
        },
      ],
    },
  ],
};
