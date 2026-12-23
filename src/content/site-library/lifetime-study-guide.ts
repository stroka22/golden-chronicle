import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const lifetimeStudyGuide: LibraryArticle = {
  slug: "lifetime-study-guide",
  title: "The Golden Retriever Lifetime Study, a reader’s guide",
  description:
    "What Morris Animal Foundation says the study is for, what the FAQ says about enrollment, and how not to turn an update into a slogan.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["why-cancer", "hemangiosarcoma", "golden-retriever-lifespan", "common-health-issues"],
  sources: [s.morrisFaq, s.morrisStudy, s.grcaCancer],
  faqs: [
    {
      question: "Can I enroll my Golden?",
      answer:
        "No. The Foundation’s FAQ says enrollment is closed. Dogs joined from 2012 to 2015, and the cohort reached 3,044 Goldens. The study follows those dogs. It is not a test you can sign a puppy up for, and it is not a verdict on any one household.",
    },
    {
      question: "What is it trying to find?",
      answer:
        "The Foundation describes a long project whose purpose is to identify nutritional, environmental, lifestyle, and genetic risk factors for cancer and other diseases in dogs. That is a list of questions. It is not a finding that one food, one vaccine, or one lawn product is the cause.",
    },
    {
      question: "Did the study publish a new lifespan?",
      answer:
        "Not in the sense a caption often claims. The lifespan article on this site says the FAQ describes enrollment, the size of the cohort, and the purpose. A new number belongs on the Foundation’s own update. This page will not invent one, and it will not treat a social-media graphic as the paper.",
    },
    {
      question: "Does a clear bill of health from the study apply to my dog?",
      answer:
        "Your dog was not in the cohort unless you already know they were. Results describe the dogs who were enrolled and the way the study measured them. They are a reason to read carefully. They are not a forecast for the Golden on your couch.",
    },
  ],
  sections: [
    {
      heading: "A closed cohort, still being followed",
      paragraphs: [
        "Morris Animal Foundation’s Golden Retriever Lifetime Study is the project people cite when they want a number about cancer in this breed. The Foundation’s FAQ, as this site has used it, says enrollment closed after dogs joined from 2012 to 2015, and that the cohort reached 3,044 Goldens. The study follows those dogs. You cannot add one.",
        "GRCA’s cancer pages are why the breed is the subject. The why-cancer article is the limit on what that means for your dog. The study is research. It is not a diagnosis, a diet, or a reason to skip a lump.",
      ],
      links: [
        { href: "/library/why-cancer", label: "Why do Goldens get cancer?" },
        { href: "/knowledge/cancer-awareness-in-goldens", label: "Cancer awareness in Golden Retrievers" },
      ],
    },
    {
      heading: "How to read an update",
      paragraphs: [
        "Start with the Foundation’s own page, not a repost. Ask what was measured, in which dogs, and what the authors say it does not prove. A finding about the enrolled Goldens is not automatically a rule for every Golden, and it is not a product endorsement unless the Foundation says that in plain words. The hemangiosarcoma article is the place this site keeps GRCA’s figures, including which ones come with a date.",
        "The lifespan article already warns against a caption that says the study proved Goldens now live a new number of years. If that number is not on the Foundation’s page, it is not a result. Public updates, including summaries the Foundation posts, are where new findings belong.",
      ],
      links: [
        { href: "/library/golden-retriever-lifespan", label: "How long do Golden Retrievers live?" },
        { href: "/library/hemangiosarcoma", label: "Hemangiosarcoma in Golden Retrievers" },
      ],
    },
    {
      heading: "What the study does not replace",
      paragraphs: [
        "It does not replace hips, elbows, eyes, and heart on a breeding dog. It does not replace a veterinary visit when your dog is sick. It does not enroll the puppy you are about to buy, so a breeder who implies the study “cleared the line” is using a project your puppy is not in.",
        "If you want to support the work, do it on the Foundation’s site, not by buying a supplement that prints the study’s name. Dr. Modiano’s GRCA article, cited on the hemangiosarcoma page, says there was no evidence that this cancer is prevented by a special diet or by the lifestyle products owners are sold. Read the update. Then walk your own dog and call your own veterinarian.",
      ],
      links: [
        { href: "/library/common-health-issues", label: "Common health issues in Golden Retrievers" },
        { href: "/library/what-chic-means", label: "What a CHIC number is, and is not" },
      ],
    },
  ],
};
