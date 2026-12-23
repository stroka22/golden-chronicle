import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const hemangiosarcomaResearch: LibraryArticle = {
  slug: "hemangiosarcoma-research",
  title: "Hemangiosarcoma research, how to read it",
  description:
    "Where GRCA and the Morris Animal Foundation publish Golden cancer research, and how not to turn a headline into a treatment.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["hemangiosarcoma", "lifetime-study-guide", "why-cancer", "cost-of-cancer-care"],
  sources: [s.grcaCancer, s.grcaHsaModiano, s.morrisFaq],
  faqs: [
    {
      question: "Where do new findings belong?",
      answer:
        "On the Golden Retriever Club of America’s cancer pages and on the Morris Animal Foundation’s own updates. A social-media graphic is not the paper. The lifetime-study guide is how this site says to read a cohort result. If the Foundation did not say it, this page will not say it either.",
    },
    {
      question: "Can I enroll my dog in the lifetime study?",
      answer:
        "No. The Foundation’s FAQ says enrollment closed after dogs joined from 2012 to 2015, and the cohort reached 3,044 Goldens. The study follows those dogs. It is not a treatment and not a test you can join.",
    },
    {
      question: "Did research find a supplement that prevents hemangiosarcoma?",
      answer:
        "Dr. Jaime Modiano’s 2019 article published by GRCA says there was no evidence that hemangiosarcoma is prevented by a special diet, by removing toys, or by the lifestyle products owners are sold. A new product that claims otherwise is ahead of that source. Ask an oncologist before you buy it.",
    },
    {
      question: "Does a clearance prevent it?",
      answer:
        "No. GRCA’s breeding screenings are hips, elbows, eyes, and heart. The club’s cancer materials say Goldens are not routinely screened for cancer. Modiano wrote that nothing known then supported a single hemangiosarcoma gene breeders could manage. Clearances still matter. They are not this warranty.",
    },
  ],
  sections: [
    {
      heading: "Read the publisher, not the repost",
      paragraphs: [
        "Hemangiosarcoma research moves, and captions move faster. The pages this site trusts for the breed are GRCA’s cancer materials and the Morris Animal Foundation’s Golden Retriever Lifetime Study. The hemangiosarcoma article already holds the club’s descriptions and the figures that come with a date. The lifetime-study guide says what the FAQ actually states about enrollment. This page will not add a percentage, a gene, or a breakthrough that those pages have not published.",
        "When you see a headline, ask who measured what, in which dogs, and what the authors say it does not prove. A finding in the enrolled cohort is not automatically a rule for your dog. A product that prints the study’s name is not the study.",
      ],
      links: [
        { href: "/library/hemangiosarcoma", label: "Hemangiosarcoma in Golden Retrievers" },
        { href: "/library/lifetime-study-guide", label: "The Golden Retriever Lifetime Study, a reader’s guide" },
      ],
    },
    {
      heading: "What those sources have already ruled out as prevention",
      paragraphs: [
        "Modiano’s 2019 GRCA article says there is no evidence this cancer is prevented by a special diet or by removing toys or by similar lifestyle changes owners are sold. The why-cancer article uses that sentence on purpose. If a newer paper changes it, it will be on the club’s or the Foundation’s site, with methods. Until then, do not rearrange the house or the bowl as if you were treating a tumor.",
        "The same article describes the disease as aggressive in dogs who have it. That is not a Golden-only life table and it is not a treatment plan. An oncologist with your dog’s staging is the person who can talk about what “prolong” might mean. The cost article is the money question, asked of that oncologist, not of a research summary.",
      ],
      links: [
        { href: "/library/why-cancer", label: "Why do Goldens get cancer?" },
        { href: "/library/cost-of-cancer-care", label: "The cost of cancer care, questions not prices" },
      ],
    },
    {
      heading: "What you do on an ordinary day",
      paragraphs: [
        "Know gum color, energy, and appetite. A collapse, pale gums, a swollen abdomen, or labored breathing is an emergency regardless of which paper you read last. The collapse article is the car. Research does not change that hour.",
        "If you breed or buy, still ask for hips, elbows, eyes, and heart. Then hear the limit. Those tests are not a cancer screen. Supporting the Foundation, if you want to, is a gift on their site, not a supplement with their logo.",
      ],
      links: [
        { href: "/library/collapse-emergencies", label: "Bloat, heatstroke, and collapse" },
        { href: "/library/parent-health-tests", label: "What health tests should parents have?" },
      ],
    },
  ],
};
