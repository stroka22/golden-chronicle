import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const akcRegistration: LibraryArticle = {
  slug: "akc-registration",
  title: "AKC registration, limited versus full",
  description:
    "What the AKC says limited registration changes, who can remove it, and why a paper is not a health clearance.",
  metaTitle: "AKC Limited vs Full Registration for Dogs · Golden Chronicle",
  metaDescription:
    "AKC limited vs full registration: what limited registration changes, who can remove it, and why registration papers are not a health clearance.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-25",
  related: ["breeder-contracts", "parent-health-tests", "grca-code-of-ethics", "puppy-scams"],
  sources: [s.akcLimited],
  faqs: [
    {
      question: "What is limited registration?",
      answer:
        "The AKC says the litter owners decide it by checking the limited box on the registration application. A dog with limited registration cannot be entered in breed competition at a licensed or member dog show. The same page says the dog can be entered in other licensed or member events, including obedience, rally, agility, field trials, hunt tests, and Canine Good Citizen. Limited registration is not a medical grade.",
    },
    {
      question: "Can the puppy’s offspring be registered?",
      answer:
        "The AKC’s rule text on that page says no offspring of a dog granted limited registration are eligible for registration. The limitation stays with the dog when ownership changes. Only the owners of the litter at birth can apply to remove it. Buying the dog does not give you that power.",
    },
    {
      question: "Who can change limited to full?",
      answer:
        "Only the litter owners, the AKC says. They file an application to revoke limited status. The limited certificate is described as white with an orange border. The full certificate is white with a purple border. A seller who promises you can “just upgrade it later” is promising something the AKC says they, not you, must file.",
    },
    {
      question: "Does full registration mean the dog is well bred?",
      answer:
        "No. It means the dog is registered without that breeding and conformation limit. Hips, elbows, eyes, and heart are the parent-test article. A purple border is not an OFA number. Papers are not a temperament test.",
    },
  ],
  sections: [
    {
      heading: "A limit on breeding and the conformation ring",
      paragraphs: [
        "The American Kennel Club’s limited-registration page says a dog registered that way is ineligible for breed competition at a licensed or member show, and eligible for other licensed or member events. The list on the page includes obedience, rally, agility, tracking, field trials, hunting tests, herding, and Canine Good Citizen, among others. A pet home that will not breed and will not show in conformation is often exactly who a breeder marks limited, to protect a breeding program. That can be a responsible choice. It is still something you should see in the contract before you pay.",
        "The litter owners check the box. They are the ones who can later apply to revoke the limit. The limitation continues regardless of a change of ownership unless those original litter owners apply to remove it. If you were promised full papers and the certificate is the limited one, that is a conversation before the dog comes home, not after.",
        "Ask to see the registration paperwork, or the application, before you pay, and ask whether it is limited or full. A promise that the puppy is “AKC” does not say which registration you will receive.",
      ],
      links: [
        { href: "/library/breeder-contracts", label: "Breeder contracts and health guarantees" },
        { href: "/library/canine-good-citizen", label: "Canine Good Citizen" },
      ],
    },
    {
      heading: "Papers are not clearances",
      paragraphs: [
        "Full or limited, the dog still needs the health conversation. The parent-test article is hips, elbows, eyes, and heart on dogs you can look up. A registered puppy from parents with no public results is an untested litter with stationery. GRCA’s code is about those screenings and about honesty when a screening was not done. Registration does not perform them.",
        "A rescue Golden may have no papers at all. That is not limited registration. It is an unknown pedigree. The rescue-puppy article is that case. Do not pay extra for “papers” a seller cannot show you in the AKC record.",
      ],
      links: [
        { href: "/library/parent-health-tests", label: "What health tests should parents have?" },
        { href: "/library/ofa-lookup", label: "How to look up a dog on OFA" },
        { href: "/library/rescue-puppies", label: "Adopting a Golden puppy from rescue" },
      ],
    },
    {
      heading: "Read the certificate you are actually getting",
      paragraphs: [
        "The AKC describes the limited certificate as white with an orange border and the full certificate as white with a purple border. Ask which one will be issued, and whether the litter owners are willing to change it. If you do not plan to breed, limited registration may be fine. If you do plan to breed, limited registration means the offspring are not eligible for registration, and you cannot lift that yourself.",
        "Breeding a Golden is the code-of-ethics article, not a side effect of full papers. Full registration is not permission. Health tests, maturity, and a plan for every puppy are the actual threshold. A purple border does not lower it.",
      ],
      links: [
        { href: "/library/grca-code-of-ethics", label: "The GRCA code of ethics" },
        { href: "/library/puppy-scams", label: "Puppy scams" },
      ],
    },
  ],
};
