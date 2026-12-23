import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const cardiacClearances: LibraryArticle = {
  slug: "cardiac-clearances",
  title: "Cardiac clearances: basic and advanced",
  description:
    "How OFA’s basic heart listen differs from an advanced clearance with an echocardiogram, and which one GRCA’s code is pointing at.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["subvalvular-aortic-stenosis", "ofa-lookup", "what-chic-means", "choosing-a-breeder-or-rescue"],
  sources: [s.ofaCardiac, s.grcaEthics, s.grcaParents],
  faqs: [
    {
      question: "What is the basic cardiac exam?",
      answer:
        "OFA’s basic database is an auscultation, a listen with a stethoscope, by a veterinarian. A certification number is issued for a dog found normal at 12 months or older. The number shows the examiner type: C for cardiologist, S for specialist, P for practitioner. It is valid for one year. Dogs under 12 months can be listened to for the owner’s information. That is not a certification.",
    },
    {
      question: "What changed for the advanced clearance?",
      answer:
        "Since October 1, 2020, OFA has required an echocardiogram, done by a board-certified veterinary cardiologist, for an advanced clearance, in every breed. A listen alone cannot enter that database. A Holter monitor is an extra requirement for Boxers and Dobermans, not for Goldens.",
    },
    {
      question: "Which one does GRCA ask for?",
      answer:
        "The Code of Ethics, for dogs in the United States, asks for a heart report at 12 months or older from a diplomate in cardiology, recorded where buyers can see it. That is a cardiologist, not a puppy-visit listen by a general practitioner. Read the letters on the OFA line. A “P” is not that report.",
    },
    {
      question: "Does a normal heart exam last forever?",
      answer:
        "OFA says basic clearances are valid for one year because acquired disease can show up later, and it recommends annual exams. On the advanced side, a normal congenital clearance is treated as permanent, and the adult-onset clearance is valid for one year. Ask which tier you are looking at, and the date.",
    },
  ],
  sections: [
    {
      heading: "Two databases, not two opinions of the same listen",
      paragraphs: [
        "OFA keeps a basic cardiac database and an advanced one. Basic certification is the stethoscope exam. The registry number, for a dog normal at 12 months or older, tells you who listened: cardiologist, another specialist, or a practitioner. Advanced certification has to be a cardiologist, ACVIM or ECVIM, and since October 2020 it has to include an echocardiogram. OFA’s reason is that some congenital and acquired disease is hard or impossible to hear.",
        "A puppy’s heart listen at eight weeks can be useful information. OFA says it does not produce a certification. Neither does any exam before 12 months. A listing that calls a baby puppy “heart clear” is ahead of the form.",
      ],
      links: [
        { href: "/library/ofa-lookup", label: "How to look up a dog on OFA" },
        { href: "/library/subvalvular-aortic-stenosis", label: "Subvalvular aortic stenosis" },
      ],
    },
    {
      heading: "What the Golden club is asking you to see",
      paragraphs: [
        "GRCA’s code asks for a cardiologist’s report at 12 months or older, in a public database, alongside hips, elbows, and eyes. The parent-screening page says the same thing in plainer words: verify the heart line yourself. Subvalvular aortic stenosis is the heart disease that page of this site explains. A murmur is not a diagnosis you make from the listing, and a normal listen is not a lifetime promise. SAS and other disease can be the reason a cardiologist wants the echocardiogram rather than the stethoscope alone.",
        "If the OFA line is a basic exam by a practitioner, you may still buy the dog. You should not describe that line as the clearance the code named. Ask whether a cardiologist has seen the parents, and ask to read that report.",
      ],
      links: [
        { href: "/library/grca-code-of-ethics", label: "The GRCA Code of Ethics" },
        { href: "/library/what-chic-means", label: "What a CHIC number does not mean" },
      ],
    },
    {
      heading: "Your own dog, after the purchase",
      paragraphs: [
        "A pet does not need a breeding clearance to deserve a listen when a veterinarian hears something, or when a dog tires, coughs, or collapses. Those signs are an exam, not a database search. The collapse article is the emergency version. The clearance is a breeder’s document. The clinical heart is the dog in the room.",
        "Do not buy a “heart supplement” because a parent’s form was preliminary. Nothing on OFA’s cardiac page is a food.",
      ],
      links: [
        { href: "/library/collapse-emergencies", label: "Bloat, heatstroke, and collapse" },
        { href: "/library/choosing-a-breeder-or-rescue", label: "Choosing a breeder or a rescue" },
      ],
    },
  ],
};
