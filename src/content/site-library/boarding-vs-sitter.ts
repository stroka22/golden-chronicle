import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const boardingVsSitter: LibraryArticle = {
  slug: "boarding-vs-sitter",
  title: "Boarding or a pet sitter",
  description:
    "The questions that decide whether a Golden stays home or goes to a kennel, without a national price or a brand.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["separation-anxiety", "traveling-with-a-golden-retriever", "core-vaccines", "house-training-an-adult"],
  sources: [s.avmaTravel, s.cdcTravel],
  faqs: [
    {
      question: "Which is safer?",
      answer:
        "Whichever one you have actually inspected for this dog. A sitter who does not know the escape routes, and a kennel that mixes unknown dogs with no supervision, can both fail. There is no breed-wide winner. There is a list of questions.",
    },
    {
      question: "What health records should a kennel see?",
      answer:
        "Ask them, and compare the list with your veterinarian. Rabies is the one the travel pages keep returning to. Many kennels also ask about the rest of the core vaccines and about kennel cough. This page will not invent a required set. Bordetella rules vary by facility. Heartworm, flea, and tick prevention should be current because you are sending the dog into a new yard, not because a blog said so.",
    },
    {
      question: "Our dog panics when left. Is boarding worse?",
      answer:
        "It can be. The separation-anxiety article is the dog who is not merely bored. A kennel is a longer, louder version of alone. A sitter who stays in the house may be kinder, and a sitter who leaves for eight hours is alone-time again. Tell them the truth about the dog. A surprise panic is how a dog gets hurt or returned early.",
    },
    {
      question: "What do we leave behind?",
      answer:
        "The food they already eat, measured. Medicines with the veterinarian’s label, not a handwritten guess. A leash, a collar with a current tag, the clinic’s number, and the emergency hospital’s number. Your itinerary. A note about food guarding, fence jumping, and anything they must not be fed. The poisons article is why “a little people food” is not a kindness you leave to chance.",
    },
  ],
  sections: [
    {
      heading: "Home is familiar. A kennel is supervised by strangers.",
      paragraphs: [
        "A pet sitter keeps the dog in the house the dog already knows: the yard, the stairs, the bedtime. The risk is the person. Do they stay, or do they drop in? Can they handle a Golden who is strong on a leash? Do they know what bloat looks like well enough to drive, not to search? A kennel’s risk is the other direction: staff, other dogs, a new virus, and a dog who has never slept in a run.",
        "Visit both before you need them. A kennel you have not walked through is a brochure. A sitter you have not watched with your dog is a reference. Ask who is on site overnight. Ask what happens if the dog vomits, limps, or will not eat. Ask which veterinary hospital they use, and whether they will call you before they authorize care. Write the dollar limit you actually mean, or do not be surprised by the one they assume.",
      ],
      links: [
        { href: "/library/separation-anxiety", label: "Separation anxiety" },
        { href: "/library/bloat-and-gdv", label: "Bloat and GDV" },
      ],
    },
    {
      heading: "Health, before the suitcase is closed",
      paragraphs: [
        "The travel article is the certificate and the rabies record for a trip you take with the dog. Boarding is the version where the dog stays and the papers still matter. Confirm vaccines with your veterinarian against the kennel’s list, early enough to booster if a vaccine is actually due. Do not vaccinate the morning of drop-off because a form looked incomplete. The core-vaccine article is the standing plan. Kennel cough is a facility question, not a universal law this page will invent.",
        "Send the prevention the dog is already on. A gap in flea, tick, or heartworm coverage is a bad week to enter a new yard. The heartworm and flea articles are why that is not seasonal.",
      ],
      links: [
        { href: "/library/core-vaccines", label: "Core vaccines for Golden Retrievers" },
        { href: "/library/heartworm", label: "Heartworm disease" },
        { href: "/library/flea-and-tick-prevention", label: "Flea and tick prevention" },
      ],
    },
    {
      heading: "The note that prevents a phone call at midnight",
      paragraphs: [
        "Feed the usual food, in the usual amount. A kennel dinner of leftovers is the holiday-foods problem without the holiday. If the dog guards a bowl, say so and ask them to feed the dog alone. The guarding article is why that is not optional. If the dog is not fully house trained, say that too. The adult house-training article is the plan, and a sitter who expects a perfect adult will punish a dog who needed a schedule.",
        "Leave a way to reach you, and a second person if you will be on a plane. The flying article is the trip you take without the dog only if you have already solved this page. A Golden who is safe at home with a prepared person is a better plan than a dog in cargo because you did not want to ask a neighbor.",
      ],
      links: [
        { href: "/library/resource-guarding", label: "Resource guarding" },
        { href: "/library/house-training-an-adult", label: "House training an adult rescue Golden" },
        { href: "/library/common-poisons", label: "Chocolate, xylitol, and other poisons" },
        { href: "/library/flying", label: "Flying with a Golden Retriever" },
      ],
    },
  ],
};
