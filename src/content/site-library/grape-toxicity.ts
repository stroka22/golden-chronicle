import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const grapeToxicity: LibraryArticle = {
  slug: "grape-toxicity",
  title: "Grape and raisin toxicity",
  description:
    "Why the ASPCA says there is no safe number of grapes or raisins for a dog, and what to do instead of waiting to see.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["common-poisons", "holiday-foods", "vomiting-and-diarrhea", "counter-surfing"],
  sources: [s.aspcaFoods, s.avmaFirstAid],
  faqs: [
    {
      question: "My Golden ate one grape. Is that too little to matter?",
      answer:
        "The ASPCA says grapes and raisins can injure kidneys, that tartaric acid is the suspected toxic component, and that there is no safe number on that page. One grape is a call, not a calculation. Do not wait for vomiting to decide it counted.",
    },
    {
      question: "What about raisins, trail mix, or grape juice?",
      answer:
        "Raisins are on the same ASPCA list. Trail mix, baked goods, and a handful off the floor count. Call with the best guess of how much, the dog’s weight, and the package if you have it. Do not decide a cooked grape is a different food.",
    },
    {
      question: "Should I make him vomit?",
      answer:
        "Only if a veterinarian or a poison line tells you to. The AVMA first-aid brochure lists the ASPCA Animal Poison Control Center at 888-426-4435 and the Pet Poison Helpline at 855-764-7661. A fee may apply. Do not start hydrogen peroxide, milk, or a home remedy.",
    },
    {
      question: "He seems fine. Can I watch overnight?",
      answer:
        "Call first. Kidney injury is not something you can see in the hour after the snack. The vomiting article is for a dog who is already sick. Grapes are a reason to get instructions before that point.",
    },
  ],
  sections: [
    {
      heading: "There is no safe serving",
      paragraphs: [
        "The ASPCA’s people-foods page is the list this site uses for chocolate, xylitol, onions, and the rest. Grapes and raisins are on it because they can damage kidneys. The page does not offer a number of grapes per pound that is fine for a Golden. A large dog is not a reason to shrug off a small amount. The common-poisons article already says one grape is a call.",
        "Tartaric acid is the component the ASPCA names as suspected. That is not an invitation to compare brands or to decide a green grape is different from a red one. If the dog ate it, you are done guessing.",
      ],
      links: [
        { href: "/library/common-poisons", label: "Chocolate, xylitol, and other poisons" },
        { href: "/library/holiday-foods", label: "Holiday foods that are dangerous for dogs" },
      ],
    },
    {
      heading: "Call, with the facts you have",
      paragraphs: [
        "Your veterinarian, an emergency clinic, or a poison line. The AVMA brochure lists the ASPCA Animal Poison Control Center at 888-426-4435 and the Pet Poison Helpline at 855-764-7661, and it notes that a fee may apply. Have the dog’s weight, the approximate amount, and the time. A photo of the bag helps. Do not induce vomiting unless they tell you to. Some substances do more harm on the way back up, which is why the poisons article refuses a home recipe.",
        "If the dog is already vomiting, weak, or not himself, go. The vomiting article is how to tell an urgent gut problem from a wait-until-morning one. Grapes skip the debate. You have already called.",
      ],
      links: [
        { href: "/library/vomiting-and-diarrhea", label: "Vomiting and diarrhea: when it is urgent" },
        { href: "/library/collapse-emergencies", label: "Bloat, heatstroke, and collapse" },
      ],
    },
    {
      heading: "Keep them out of the house on purpose",
      paragraphs: [
        "A Golden will take food off a counter, a lunchbox, and a child’s hand. The counter-surfing article is that habit. Grapes and raisins do not get to live on the low table. Trail mix in a backpack on the floor is the hiking version of the same mistake. Trash that smells like fruit is still trash.",
        "If a veterinarian is treating the dog, ask what to watch after you go home and when to come back. Do not add a kidney supplement because a forum listed one. The clinic has the bloodwork. You have the job of keeping the next grape off the floor.",
      ],
      links: [
        { href: "/library/counter-surfing", label: "Counter surfing" },
        { href: "/library/senior-bloodwork", label: "Senior bloodwork, questions to ask" },
      ],
    },
  ],
};
