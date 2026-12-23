import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const nightWaking: LibraryArticle = {
  slug: "night-waking",
  title: "Night waking in puppies",
  description:
    "Why a Golden puppy who cries at night may need the yard, the crate lesson, or a veterinarian, and why the AKC says not to use the crate as punishment.",
  stage: "puppy",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["alone-time", "puppy-weeks-8-to-10", "puppy-diarrhea", "settle-and-place"],
  sources: [s.akcCrate],
  faqs: [
    {
      question: "Should a puppy sleep through the night?",
      answer:
        "This page will not name an age when that happens. A young Golden often still needs a toilet trip after bedtime. The AKC’s crate guidance says vocalizing can mean stress, anxiety, boredom, hunger, or a need to go outside. Take the need-to-go possibility seriously before you decide the puppy is training you.",
    },
    {
      question: "Do I ignore the crying?",
      answer:
        "Not if it might be the bladder, pain, or illness. A short, boring trip outside, then back to the bed, is the house-training pattern. If the puppy has just been out and is only protesting the dark, you do not have to start a play session. You also do not scold. Punishment does not connect, and the AKC says never to use the crate as punishment.",
    },
    {
      question: "The crate is in another room and the puppy panics.",
      answer:
        "The AKC notes that whining soon after the door closes is often stress, and that it is common in puppies who have not learned to be alone. Move the crate closer for now, where the puppy can hear you, and read the alone-time article before you lengthen the distance. A puppy who is injuring themselves trying to get out needs a different setup the same night, not a longer lock.",
    },
    {
      question: "When is night waking a medical problem?",
      answer:
        "Vomiting, diarrhea, straining, blood, a painful cry, or a puppy who cannot settle and seems ill. The diarrhea article is the first-week version. Call. Do not wait for morning because the clock says it is a training issue.",
    },
  ],
  sections: [
    {
      heading: "The first question is the bladder",
      paragraphs: [
        "A Golden puppy who wakes and cries is often a puppy who needs to go out. The AKC’s crate article lists a need to go outside among the reasons a dog vocalizes in a crate, next to stress, anxiety, boredom, and hunger. Carry or leash the puppy to the same outdoor spot, wait, reward if they finish, and go back to bed. No game. No kitchen party. The weeks-8-to-10 article is the rest of that first fortnight.",
        "Do not invent a rule that a puppy of a certain week should hold it until dawn. If you want a schedule for this puppy, ask the veterinarian. Overnight trips are ordinary. They get less frequent as the puppy can hold more, which you will notice, not as a date you read here.",
      ],
      links: [
        { href: "/library/best-dog-crate-cover-for-golden-retrievers", label: "Best dog crate cover for a Golden Retriever" },
        { href: "/library/puppy-weeks-8-to-10", label: "A Golden puppy at 8 to 10 weeks" },
        { href: "/knowledge/crate-and-house-training", label: "Crate and house training" },
      ],
    },
    {
      heading: "The crate has to mean rest",
      paragraphs: [
        "The AKC says never to use the crate for punishment, and not to leave a dog inside too long. A crate that only appears when you are frustrated will not be a bedroom at 2 a.m. Feed a few meals beside it, toss a treat for approaching it, and let the puppy nap there while you are still in the room. The settle article is the same idea on a mat.",
        "Whining that starts within minutes is, in the AKC’s words, often stress, and it is common in puppies who have not been taught to be alone. That is a shorter absence and a closer crate, not a lecture through the door. The alone-time article is how you stretch the skill in the daytime, when you can watch. Night is a poor hour to start the whole project.",
      ],
      links: [
        { href: "/library/alone-time", label: "Alone time" },
        { href: "/library/settle-and-place", label: "Settle and place" },
        { href: "/gear/best-crates", label: "Best crates and gates for Golden Retrievers" },
        { href: "/gear/best-dog-beds", label: "Best dog beds for Golden Retrievers: sizes, foam and covers" },
      ],
    },
    {
      heading: "Illness is not a sleep regression",
      paragraphs: [
        "A puppy who is also vomiting, having diarrhea, or crying as if something hurts is not working a training theory. The puppy-diarrhea article is when the first week’s stool is the emergency. Straining or blood belongs in the same phone call. Do not withhold water overnight because you hope a drier puppy will sleep.",
        "If the nights are loud and the days are glassy and bitey, the nap article is the other half. An overtired puppy often will not sleep. More play at midnight is how that loop continues.",
      ],
      links: [
        { href: "/library/puppy-diarrhea", label: "Puppy diarrhea in the first week" },
        { href: "/library/puppy-naps", label: "Sleep and overtired puppies" },
      ],
    },
  ],
};
