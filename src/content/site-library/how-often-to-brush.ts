import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const howOftenToBrush: LibraryArticle = {
  slug: "how-often-to-brush",
  title: "How often to brush a Golden Retriever",
  description:
    "The AKC and GRCA rhythm: about once a week in ordinary weeks, daily when the undercoat is blowing, and why a bristle brush is the wrong tool.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["grooming-and-shedding", "shedding-season", "how-often-to-bathe", "shaving-a-golden"],
  sources: [s.akcGrooming, s.akcStandard],
  faqs: [
    {
      question: "Is once a week enough?",
      answer:
        "For a companion Golden who is not blowing coat, the AKC grooming article, quoting GRCA’s director of education, says brush once a week. During a heavy shed, the same guidance is once a day, so the dead undercoat lands in the brush instead of the house.",
    },
    {
      question: "Which brush?",
      answer:
        "A pin brush, not a bristle brush. The AKC article says a bristle brush will not get through a Golden’s coat. Use a metal comb with medium to wide teeth on the feathering behind the ears, on the chest, the legs, and the tail.",
    },
    {
      question: "Should I brush before a bath?",
      answer:
        "Yes. The AKC says to brush before bathing. Wet loose hair mats tighter. Back-brush with the pin brush to lift dead undercoat, then brush in the direction the coat grows.",
    },
    {
      question: "What if I find a mat?",
      answer:
        "Spray water or a conditioner and work it slowly. Dry yanking breaks hair and teaches the dog that the brush hurts. If a mat is tight on the skin, stop and ask a groomer or veterinarian to show you. Scissors against the skin are how dogs get cut. Shaving the body is not the routine fix. The shaving article explains the exceptions.",
    },
  ],
  sections: [
    {
      heading: "A weekly job, and a daily one twice a year",
      paragraphs: [
        "The Golden coat the AKC standard describes is dense and water-repellent, with a softer undercoat under a firmer outer coat. Dead undercoat has to leave. Nancy Talbott, director of education for the Golden Retriever Club of America, tells the AKC’s grooming article to brush once a week when shedding is ordinary, and once a day with a pin brush when the shed is heavy, so the hair does not coat the house.",
        "That is the whole calendar. It is not a spa schedule and it is not optional if you want the coat to do its job. A skipped month is when mats start behind the ears and in the feathering. The shedding-season article is what the heavy weeks look like. This page is the brush in your hand.",
      ],
      links: [
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
        { href: "/library/shedding-season", label: "Shedding season and blowing coat" },
      ],
    },
    {
      heading: "How to brush, not just how often",
      paragraphs: [
        "Talbott’s method, as the AKC reports it: do not use a bristle brush, because it skates over a thick Golden coat. For tangles, mist with water or a conditioner. A smooth coat can be brushed dry. Comb the feathering behind the ears, chest, legs, and tail. Back-brush the body with the pin brush to lift dead undercoat and to find debris such as twigs or foxtails, then brush in the direction the coat grows.",
        "Line the brush up so you are moving hair, and part the coat enough to see skin in the places that mat: behind the ears, under the collar, the chest, the backs of the thighs, the tail. Five honest minutes on those spots beats a glossy pass over the back. If the dog is new to this, stop while they are still willing and pay them. A battle teaches them to leave the room when they see the brush.",
      ],
      links: [
        { href: "/gear/best-brushes", label: "Best brushes and grooming tools for Golden Retrievers" },
        { href: "/library/mats-and-feathering", label: "Mats and feathering in a Golden coat" },
      ],
    },
    {
      heading: "What the brush is also for",
      paragraphs: [
        "The AKC grooming article notes that regular hands on the coat find lumps and skin infections early enough to show a veterinarian. A brush day is a lump day. Run your fingers over the ribs, the armpits, and the groin. Red skin, a yeasty smell, or hair coming out in patches is not a shed. The allergies and hot-spot articles are the difference. Call the clinic instead of buying a stronger brush.",
        "Puppies and newly adopted dogs get the same tools and shorter sessions. The puppy grooming chapter is the handling practice. An adult who was shaved or matted may need the sessions even shorter. Preserve the coat. The point of the pin brush is to remove dead undercoat, not to thin the dog into a different breed.",
      ],
      links: [
        { href: "/library/allergies-and-itchy-skin", label: "Allergies and itchy skin" },
        { href: "/library/hot-spots", label: "Hot spots" },
        { href: "/library/shaving-a-golden", label: "Why shaving a Golden is not routine care" },
      ],
    },
  ],
};
