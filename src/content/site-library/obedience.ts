import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const obedience: LibraryArticle = {
  slug: "obedience",
  title: "Obedience",
  description:
    "What the AKC says an obedience trial asks a dog to do, and why a Golden’s joints and a CGC title are separate questions.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["canine-good-citizen", "training-basics", "agility", "force-free-training"],
  sources: [s.akcObedience, s.akcLimited, s.akcLargeBreed],
  faqs: [
    {
      question: "Is Canine Good Citizen the same as obedience?",
      answer:
        "No. CGC is a manners test. An obedience trial is an AKC sport with exercises the current regulations define. A CGC ribbon does not enter you in a trial.",
    },
    {
      question: "Can a dog with limited registration compete?",
      answer:
        "The AKC’s limited-registration page lists obedience among the events a limited dog may enter. Limited registration blocks breed competition at a licensed or member show. It is not a training ban.",
    },
    {
      question: "When can a Golden start jumping for a title?",
      answer:
        "Ask your veterinarian. The AKC large-breed article says repetitive impact is a growth-plate concern, and fusion is often around 16 to 18 months in large dogs. The obedience page itself includes jumping among the things trials ask. This site will not set a jump height.",
    },
  ],
  sections: [
    {
      heading: "What the AKC says the sport is",
      paragraphs: [
        "The AKC describes obedience as one of its oldest sporting events, developed in the 1930s, and open to all dogs. It says trials include walking on and off leash, retrieving, jumping, and stays, and that the dog should show willingness and enjoyment while working with the handler.",
        "That is the shape of the sport. The exact exercises, scoring, and titles are in the current regulations. This page will not copy them. They change, and a copied course map is how people train the wrong pattern.",
      ],
      links: [{ href: "/library/canine-good-citizen", label: "Canine Good Citizen" }],
    },
    {
      heading: "A pet does not need a title",
      paragraphs: [
        "The same AKC page says every owner should consider some form of obedience training, whether or not they compete, because it builds communication. A family Golden who sits, comes, and walks on a loose leash has the useful part. A trial is optional.",
        "Train with rewards. The force-free article is the AVSAB position: reward-based methods for skills and for unwanted behavior. A sport that asks for precision is not a reason to add a correction you would not use in the kitchen.",
      ],
      links: [
        { href: "/library/force-free-training", label: "Force-free training" },
        { href: "/library/training-basics", label: "Training basics" },
      ],
    },
    {
      heading: "Joints before jumps",
      paragraphs: [
        "Retrieving and heeling can start as short, calm sessions. Jumping is the piece that shares a risk with agility. The agility article is why this site refuses to print a jump height. Get a veterinary opinion on this dog before you enter a class that jumps.",
        "A dog who is lame does not “work through it” for a qualifying score. Stop and call.",
      ],
      links: [
        { href: "/library/agility", label: "Agility and joints" },
        { href: "/library/stairs-and-growth-plates", label: "Growth plates" },
      ],
    },
  ],
};
