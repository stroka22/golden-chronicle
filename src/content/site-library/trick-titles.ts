import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const trickTitles: LibraryArticle = {
  slug: "trick-titles",
  title: "Trick titles",
  description:
    "What the AKC Trick Dog program says tricks are for, and why a jump is still a joint question.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["canine-good-citizen", "training-basics", "agility", "service-dogs-and-esas"],
  sources: [s.akcTrickDog, s.akcLargeBreed],
  faqs: [
    {
      question: "Do I need a class?",
      answer:
        "The AKC says you can teach tricks yourself or go to a class. A class is useful if you want a teacher to see the dog. It is not required by that sentence. The training-cost article is how to read a class fee.",
    },
    {
      question: "Is a trick title a service-dog certificate?",
      answer:
        "No. The AKC describes tricks as behaviors designed to entertain. A service dog, under the ADA page this site already uses, is individually trained to do work for a person with a disability. Entertainment is not that work.",
    },
    {
      question: "Can a puppy earn one?",
      answer:
        "Read the current Trick Dog rules for any age they set. This page will not copy them. A trick that asks for jumping is the growth-plate question in the agility article, often into 16 to 18 months for a large dog. A spin or a chin rest is a different load.",
    },
  ],
  sections: [
    {
      heading: "Entertainment, on purpose",
      paragraphs: [
        "The AKC Trick Dog page says trick training is popular because it is fun, that you can teach the dog yourself or in a class, and that tricks are behaviors designed to entertain. The range they describe runs from a simple cue, such as getting in a box, to several behaviors chained together.",
        "This page will not list the tricks or the title ladder. Those live on the current AKC page and change. Train the trick you can mark and pay. The marker article is the timing.",
      ],
      links: [{ href: "/library/marker-training", label: "Marker training" }],
    },
    {
      heading: "Keep the body in the trick",
      paragraphs: [
        "The AKC large-breed guidance treats repetitive impact as a concern while growth plates are open, often around 16 to 18 months in large dogs. A trick that is a jump, a weave through a person’s legs at speed, or a repeated stand on the hind legs is that concern. Choose a trick the dog can do on the flat until a veterinarian has looked at this dog.",
        "Stop if the dog is sore the next day. A title is not a treatment.",
      ],
      links: [{ href: "/library/agility", label: "Agility and joints" }],
    },
    {
      heading: "Manners are a different test",
      paragraphs: [
        "Canine Good Citizen is a manners test. Tricks are a show. Neither one creates a right to enter a shop. The service-dog article is that line, again, because trick titles get sold as if they were credentials.",
        "If the dog will not offer a trick without looking worried, you do not have a title problem. You have a dog who does not want the game. Stop.",
      ],
      links: [
        { href: "/library/canine-good-citizen", label: "Canine Good Citizen" },
        { href: "/library/service-dogs-and-esas", label: "Service dogs" },
      ],
    },
  ],
};
