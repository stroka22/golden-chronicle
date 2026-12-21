import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const lipomas: LibraryArticle = {
  slug: "lipomas",
  title: "Lipomas and other fatty lumps",
  description:
    "Why a soft, movable lump still needs a needle, and why Merck does not let you call it a lipoma from the couch.",
  metaTitle: "Lipomas in Dogs: Fatty Lumps and What to Do · Golden Chronicle",
  metaDescription:
    "Lipomas in dogs are soft, movable fatty lumps, but any lump needs a vet to name it. Why you can’t diagnose one by looking, and why a needle sample helps.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["lumps-and-bumps", "mast-cell-tumors", "senior-golden-care", "obesity"],
  sources: [s.merckSkinTumors],
  faqs: [
    {
      question: "Are lipomas common in Goldens?",
      answer:
        "Merck calls lipomas common tumors of fat in dogs, especially older dogs, and names Dobermans, Labradors, Miniature Schnauzers, and mixed-breed dogs as the breeds most at risk on that page. Golden Retrievers are not on that list. A Golden can still grow one. The breed line is not a diagnosis.",
    },
    {
      question: "If it is soft and it moves, is it a lipoma?",
      answer:
        "That is how many lipomas feel: soft, lumpy, and free under the skin. Merck says a fine-needle sample is still necessary, because other tumors, including mast cell tumors, can mimic a lipoma. Feeling is how you find it. The slide is how someone names it.",
    },
    {
      question: "Do they have to come off?",
      answer:
        "Merck says benign tumors that are not ulcerated and do not get in the dog’s way may not need treatment, especially in an older dog. It also says lipomas should not be ignored, because some grow and some cannot be told from a more invasive fatty tumor without tissue. Surgery is the cure they name when removal is chosen. Your veterinarian decides for this lump.",
    },
    {
      question: "Will weight loss shrink it?",
      answer:
        "Merck mentions a weight-loss diet before surgery so the surgeon can see the edges, not as a treatment that dissolves the lump. The obesity article is the body. It is not a promise that the lump goes away.",
    },
  ],
  sections: [
    {
      heading: "A fatty tumor is still a tumor someone has to name",
      paragraphs: [
        "Merck describes lipomas as benign tumors of fat. They are common in dogs, generally in older dogs, often on the trunk and near the tops of the legs. Many feel soft and move when you push them. Some blend into the fat around them, so the edge is hard to find. Benign, on that page, means the growth is not invading and spreading the way a cancer does. It does not mean you can skip the sample.",
        "The same chapter says a needle aspirate is needed to exclude tumors that mimic lipomas, and it names mast cell tumors. The lumps article is the house rule: new lumps get seen. The mast-cell article is why a lump that changes size is not reassuring.",
      ],
      links: [
        { href: "/library/lumps-and-bumps", label: "Lumps and bumps: when to see a vet" },
        { href: "/library/mast-cell-tumors", label: "Mast cell tumors in dogs" },
      ],
    },
    {
      heading: "What “leave it” is allowed to mean",
      paragraphs: [
        "Merck says that for a benign tumor that is not open and does not interfere with normal life, treatment may be unnecessary, especially in an aged dog. That is a veterinarian’s decision after a sample, not a family decision after a squeeze. Lipomas can grow. Some cannot be distinguished from infiltrative lipomas or liposarcomas by look alone. Infiltrative lipomas are rare. They can grow into muscle. Merck calls surgery, with a margin of normal tissue, the treatment of choice for those.",
        "If removal is planned, Merck notes that dietary restriction for several weeks beforehand may help the surgeon see the edges. That is a pre-surgical plan, not a home cure. Ask what you should measure while you watch a lump that was sampled and left in place: size, soreness, and whether the dog can lie on that side.",
      ],
      links: [
        { href: "/library/obesity", label: "Obesity as a disease" },
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
      ],
    },
    {
      heading: "The lumps that are not this article",
      paragraphs: [
        "A hard, painful swelling on a leg is the osteosarcoma article until radiographs say otherwise. A lump that ulcerates, grows fast, or comes with vomiting is not a watch-and-wait fatty tumor. Skin tags and fibromas are other benign lumps Merck describes, and Goldens are named among breeds at higher risk for fibromas on that page. Even that sentence is not a diagnosis. It is another reason the needle exists.",
        "Write the date and a photo next to a coin. Bring it. The common-health article is the rest of the breed’s list. A lipoma, once named, is one item on it.",
      ],
      links: [
        { href: "/library/osteosarcoma", label: "Osteosarcoma in dogs" },
        { href: "/library/common-health-issues", label: "Common health issues in Golden Retrievers" },
      ],
    },
  ],
};
