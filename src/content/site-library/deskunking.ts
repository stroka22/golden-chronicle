import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const deskunking: LibraryArticle = {
  slug: "deskunking",
  title: "Skunks and mud",
  description:
    "Why this page will not print a peroxide recipe, and when a smell is a bath versus a call to a poison line.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["common-poisons", "how-often-to-bathe", "shaving-a-golden", "ear-infections"],
  sources: [s.avmaFirstAid, s.akcGrooming],
  faqs: [
    {
      question: "What is the home recipe?",
      answer:
        "This page will not print one. Hydrogen peroxide, baking soda, and dish soap show up together in folklore doses that change from blog to blog. The AVMA first-aid guidance already says not to start hydrogen peroxide or a home remedy. A skunk does not create an exception.",
    },
    {
      question: "Who do I call if it is in the eyes or the mouth?",
      answer:
        "Your veterinarian, or a poison line if the clinic says to use one. The AVMA brochure lists the ASPCA Animal Poison Control Center at 888-426-4435 and the Pet Poison Helpline at 855-764-7661. A fee may apply. Do not induce vomiting because the dog smells.",
    },
    {
      question: "Should I shave the coat to get the smell out?",
      answer:
        "No. A Golden’s coat is insulation, and shaving is the exception a veterinarian might make for a medical mat, not for an odor. The shaving article is that line. Wash and dry. Repeat a dog shampoo bath if the clinic agrees. Do not use a human acne wash.",
    },
  ],
  sections: [
    {
      heading: "Smell is not a chemistry set",
      paragraphs: [
        "A skunked dog is miserable and the house is worse. That is not a reason to mix a dose you found online. The poisons article, citing the AVMA first-aid brochure, says not to start hydrogen peroxide, milk, or a home remedy, and not to induce vomiting unless a veterinarian or a poison line tells you to. Peroxide is one of the things people use to make a dog vomit. It does not become safe because the goal is a smell.",
        "If the spray hit the eyes, the dog is pawing at the face, drooling, or vomiting, call. Have the dog’s weight ready. The phone numbers are on the poisons page.",
      ],
      links: [{ href: "/library/common-poisons", label: "Poisons and the phone numbers" }],
    },
    {
      heading: "A bath, then a dry",
      paragraphs: [
        "Mud, without a skunk, is the ordinary bath in the bathing article: a dog shampoo, not a dish soap experiment, and a thorough dry so the feathering does not stay damp. The AKC grooming guidance is the weekly brush and the bath you already know how to do. Outdoor dirt does not need a new product line.",
        "Keep the dog off the sofa until the coat is dry. A wet Golden who rolls will put the yard back on.",
      ],
      links: [{ href: "/library/how-often-to-bathe", label: "How often to bathe" }],
    },
    {
      heading: "After the smell fades",
      paragraphs: [
        "Watch the eyes for a day. Redness, squinting, or a dog who will not let you near the face belongs with the clinic the same day, not with a second bottle.",
        "Tell the clinic if there was a bite or a fight, not only a spray. Do not start a vaccine schedule from this page.",
      ],
    },
  ],
};
