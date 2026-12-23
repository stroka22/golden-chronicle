import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const mastCellTumors: LibraryArticle = {
  slug: "mast-cell-tumors",
  title: "Mast cell tumors in dogs",
  description:
    "Why a skin lump that changes size needs a needle, not a watch-and-wait, and what ACVS says a biopsy can tell you that an aspirate cannot.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["lumps-and-bumps", "common-health-issues", "allergies-and-itchy-skin", "senior-golden-care"],
  sources: [s.acvsMast],
  faqs: [
    {
      question: "Are mast cell tumors common?",
      answer:
        "The American College of Veterinary Surgeons says they are the most common skin tumor in dogs and about 14 to 21 percent of skin tumors diagnosed in dogs. Goldens are on the breed list on that page. Boxers and Boston terriers account for about half of cases in that account. Being on the list is not a prediction for your dog.",
    },
    {
      question: "Why does the lump change size?",
      answer:
        "ACVS says mast cell tumors can swell and shrink from day to day when the cells release granules that irritate the tissue. Histamine in those granules can also upset the stomach. A lump that “comes and goes” is a reason to sample it, not a reason to relax.",
    },
    {
      question: "Can a needle tell the grade?",
      answer:
        "ACVS says a needle aspirate diagnoses most mast cell tumors, because the cells have a typical look. The grade, which is what prognosis hangs on, requires the tumor to be removed or biopsied and read by a pathologist. Looking at the lump is not grading it.",
    },
    {
      question: "Where do they spread?",
      answer:
        "ACVS says spread often starts at the local lymph node and can continue to bone marrow, spleen, liver, and other skin. Lungs are less common in that description. Staging, if your veterinarian recommends it, can include a lymph-node sample, ultrasound, or chest radiographs. That plan is individual.",
    },
  ],
  sections: [
    {
      heading: "A skin tumor that can look like nothing much",
      paragraphs: [
        "The American College of Veterinary Surgeons calls mast cell tumors the most common skin tumor of dogs, about 14 to 21 percent of canine skin tumors in their figures. They are usually noticed in middle age and can occur at any age. The breed list on that page includes Golden Retrievers, along with Labradors and several others. Boxers and Boston terriers make up about half of cases. Most tumors are single. Boxers and pugs are the ones ACVS flags for multiple skin tumors.",
        "They usually sit in the skin or just under it. ACVS’s location ranges for dogs are trunk about 42 to 65 percent, limbs about 22 to 43 percent, and head and neck about 10 to 14 percent. Some dogs have a small lump that moves. Others have a large, hairless, ulcerated mass. Visceral disease, inside the abdomen, is a more aggressive form and is often preceded by skin tumors. Vomiting, a poor appetite, or black stool can be the histamine and the gut, not a separate stomach bug.",
      ],
    },
    {
      heading: "Sample it, then let a pathologist grade it",
      paragraphs: [
        "ACVS says a fine-needle aspirate diagnoses the tumor in almost all cases. Some tumors lack the obvious granules and need more testing. The grade, and therefore the outlook, is not known until tissue is examined after biopsy. Surgery is the usual way that tissue is obtained. Your veterinarian will talk about margins, lymph nodes, and whether an oncologist should see the dog before or after the cut. This page will not rank surgeries or name a chemotherapy protocol.",
        "Because the lump can swell when the cells degranulate, do not squeeze it for fun and do not decide it is a bug bite because it was smaller yesterday. The lumps article is the general rule: new lumps get seen. Allergies itch and can make the skin red. They do not replace a needle when there is a mass. The allergy article is for the dog who is itchy without a discrete lump, and even then the clinic should look.",
      ],
      links: [
        { href: "/library/lumps-and-bumps", label: "Lumps and bumps: when to see a vet" },
        { href: "/library/allergies-and-itchy-skin", label: "Allergies and itchy skin" },
      ],
    },
    {
      heading: "What to ask after the word is said",
      paragraphs: [
        "Ask whether the aspirate already shows mast cells, what staging they recommend, and what the surgery is meant to achieve. Ask who reads the biopsy and when you will hear the grade. Ask what vomiting or black stool should prompt a call while you wait. Ask what “watch the site” means in days, not vibes.",
        "Golden Retrievers have more than one cancer on the breed’s worry list. Hemangiosarcoma and lymphoma have their own articles and are not skin mast cell disease. A skin lump is still worth the same week, not the next season. The common-health overview is the map. The veterinarian who can feel this lump is the next step.",
      ],
      links: [
        { href: "/library/common-health-issues", label: "Common health issues in Golden Retrievers" },
        { href: "/library/hemangiosarcoma", label: "Hemangiosarcoma in Golden Retrievers" },
        { href: "/library/lymphoma", label: "Lymphoma in Golden Retrievers" },
        { href: "/knowledge/cancer-awareness-in-goldens", label: "Cancer in Golden Retrievers: signs and risk" },
      ],
    },
  ],
};
