import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const areGoldensHypoallergenic: LibraryArticle = {
  slug: "are-goldens-hypoallergenic",
  title: "Are Golden Retrievers hypoallergenic?",
  description:
    "No. The AKC says there is no completely hypoallergenic dog, and a Golden’s double coat is one of the coats that sheds.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["do-goldens-shed", "golden-retriever-vs-goldendoodle", "grooming-and-shedding", "allergies-and-itchy-skin"],
  sources: [s.akcHypoallergenic, s.akcGrooming, s.jaciAllergen],
  faqs: [
    {
      question: "Does less shedding mean fewer allergies?",
      answer:
        "Not as a rule you can buy. The AKC says allergy can be to dander and saliva, not only to hair on the floor. A dog who sheds less can still set off a person who reacts to those. A Golden sheds. That is the grooming article, and it is not the only reason this breed is a poor bet for an allergic household.",
    },
    {
      question: "What about a Golden who “doesn’t shed much”?",
      answer:
        "Individual dogs vary, and a puppy coat is not the adult coat. Variation is not a hypoallergenic breed. If someone is selling a low-shed Golden, ask to meet the adult dogs in the house and spend time with them. A promise on a listing is not a measurement.",
    },
    {
      question: "Is a Goldendoodle the allergic-friendly version?",
      answer:
        "The AKC says mixed breeds marketed as hypoallergenic are marketing. The Goldendoodle article is the longer version, including a coat that cannot be predicted and a 2012 allergen study that did not enroll Goldendoodles. Do not buy a cross to solve an allergy.",
    },
    {
      question: "The dog is itchy. Is that my allergy?",
      answer:
        "No. Your allergy and the dog’s itchy skin are different problems. The allergy article is the dog who scratches. Grain-free food is not a treatment for either one. The DCM article is why that switch needs a veterinarian.",
    },
  ],
  sections: [
    {
      heading: "The word does not apply",
      paragraphs: [
        "The American Kennel Club’s article “Do Hypoallergenic Dogs Exist?” says there is no completely hypoallergenic dog. It says allergy can be to dander and saliva, not only to hair that falls on the floor, and that mixed breeds sold as hypoallergenic are marketing. A Golden Retriever is not an exception. The breed’s coat is a double coat that sheds through the year.",
        "The same AKC article mentions a 2011 study that found no major difference in the main dog allergen, Can f 1, in homes with dogs labeled hypoallergenic compared with homes that were not. A 2012 paper in the Journal of Allergy and Clinical Immunology, already discussed on the Goldendoodle page, reached a related conclusion: the evidence did not justify calling breeds hypoallergenic. Those papers are not a measurement of the dog in front of you. They are a reason not to trust the label.",
      ],
      links: [
        { href: "/library/golden-retriever-vs-goldendoodle", label: "Golden Retriever vs Goldendoodle" },
        { href: "/library/do-goldens-shed", label: "Do Golden Retrievers shed?" },
      ],
    },
    {
      heading: "Meet the adult dog, with the allergic person present",
      paragraphs: [
        "If someone in the house has had reactions to dogs, a webpage cannot clear a breed. Spend real time with adult Goldens before you take a puppy. A short visit in a parking lot is not a test. Reactions can show up after the dog is home, which is a miserable way to find out.",
        "Brushing and bathing reduce loose hair in the house. They do not remove dander and saliva, and they do not turn the breed into a different animal. The grooming article is the maintenance. It is not an allergy treatment.",
      ],
      links: [
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
        { href: "/library/how-often-to-bathe", label: "How often to bathe a Golden Retriever" },
      ],
    },
    {
      heading: "Do not shop for a coat that will save the plan",
      paragraphs: [
        "A Poodle cross, a “light” Golden, or a dog described as furnished is still a dog. The Standard Poodle comparison is the breed people reach for next, and it has the same limit: no coat on that page is a medical clearance. If the household cannot live with a dog allergen, the honest choice is not a different retriever.",
        "The dog’s own itch is a separate appointment. Allergies in Goldens are common enough to have their own article. They are not caused by the owner’s hay fever, and they are not fixed by calling the breed hypoallergenic in reverse.",
      ],
      links: [
        { href: "/library/golden-vs-standard-poodle", label: "Golden Retriever vs Standard Poodle" },
        { href: "/library/allergies-and-itchy-skin", label: "Allergies and itchy skin" },
      ],
    },
  ],
};
