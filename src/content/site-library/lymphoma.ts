import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const lymphoma: LibraryArticle = {
  slug: "lymphoma",
  title: "Lymphoma in Golden Retrievers",
  description:
    "How GRCA describes lymphoma, how it differs from hemangiosarcoma, which lymph-node changes are worth a prompt veterinary visit, and what research can and cannot promise.",
  stage: "adult",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["hemangiosarcoma", "common-health-issues", "senior-golden-care", "pet-insurance-basics"],
  sources: [s.grcaCancerPdf, s.grcaCancer, s.grcaHealth, s.grcaParents, s.morrisStudy, s.morrisFaq],
  faqs: [
    {
      question: "Is lymphoma the same disease as hemangiosarcoma?",
      answer:
        "No. GRCA’s cancer overview says cancers are named for the cell they start in. Lymphoma starts in lymphocytes, cells of the lymph system. Hemangiosarcoma starts in the cells that line blood vessels. They are both cancers Golden families hear about, and they do not look the same or get found the same way.",
    },
    {
      question: "What swelling should I have checked?",
      answer:
        "Firm swellings under the jaw, in front of the shoulders, or behind the knees are lymph-node areas. They have causes other than lymphoma, including infection. They are not a wait-months finding. Call your veterinarian and describe what you feel, on one side or both.",
    },
    {
      question: "Does a CHIC number or an OFA hip grade lower lymphoma risk?",
      answer:
        "Those records document the screenings the parent club asks for, such as hips, elbows, eyes, and heart. GRCA does not describe a routine breeding test that rules lymphoma out. A clearance is still worth reading. It answers a different question.",
    },
    {
      question: "Can I enroll my dog in the Golden Retriever Lifetime Study?",
      answer:
        "No. Morris Animal Foundation’s FAQ says enrollment closed after dogs joined from 2012 to 2015, with a cohort of 3,044 Goldens. The study follows those dogs. It is not a test you can sign up for, and it is not a prediction for your dog.",
    },
  ],
  sections: [
    {
      heading: "A second cancer, with a different shape",
      paragraphs: [
        "When Golden owners say “cancer in the breed,” they are usually talking about two diseases, not one. Hemangiosarcoma is the silent bleeding tumor. Lymphoma is the cancer of lymphocytes, the cells of the lymph system. The Golden Retriever Club of America’s article “Understanding Cancer in Golden Retrievers,” by Rhonda Hovan, names both, and it is careful about a point that gets lost in forum posts: a cancer is identified by the cell it starts from. Lymphoma arises in the lymph system. A mass in a lymph node is not automatically lymphoma, and a tumor in the spleen is not automatically something else. The cell type is a pathology question.",
        "This page does not give you a way to diagnose lymphoma at the kitchen table. It tells you what the club has published, which changes are worth a call, and which emergencies do not wait for a breed article. Your veterinarian has the dog in front of them. That is the appointment that matters.",
      ],
    },
    {
      heading: "What GRCA has actually published",
      paragraphs: [
        "Hovan’s article, posted by GRCA, says the two cancers the piece discusses most are hemangiosarcoma, about one in five Goldens in the picture she draws, and lymphoma, about one in eight, and that together they account for about half of the cancers in the breed. She also writes that about 60 percent of Goldens die of cancer. The copy on GRCA’s site does not place a study year next to those sentences the way the club’s hemangiosarcoma FAQ places the 1998 GRCA/GRF Health Survey next to its 18.7 percent figure. Use the sentences as the club’s published overview. Do not use them as the odds taped to one puppy’s crate.",
        "The same article is worth reading for what it refuses. Hovan writes that cancer is genetic because it depends on errors in genes, and that this is not the same as a simple inherited disease. Common cancers in the breed, she writes, need many mutations. Some can be present from birth. Others arise in body cells during life and are not passed to puppies. A dog can carry risk and live a long life without cancer. A dog from long-lived parents can still become ill. She also writes that, at the time of the article, breeding only from long-lived parents did not look like a reliable way to remove the risk, because the difference between a dog who dies at 7 and a dog who lives to 14 is often not a single gene a breeder can see.",
        "That is an uncomfortable paragraph, and it is more useful than a slogan. It means you should still ask breeders for the clearances GRCA does recommend, which cover other diseases, and you should not expect those papers to say “no cancer.” The health-clearance guide explains how to read the papers that do exist.",
      ],
      links: [
        {
          href: "/library/hemangiosarcoma",
          label: "Hemangiosarcoma in Golden Retrievers",
        },
        {
          href: "/knowledge/reading-a-health-clearance",
          label: "Reading a health clearance",
        },
      ],
    },
    {
      heading: "What owners are in a position to notice",
      paragraphs: [
        "Lymph nodes sit in places a person can learn with their hands: under the jaw, in front of the shoulder, in the groin, and behind the knee. A new firm swelling in those spots, especially if it is on both sides, is a reason to call your veterinarian and describe it. Infection, dental disease, and other illnesses enlarge nodes too. You cannot sort those causes by how worried you feel. You can get the dog seen while the change is still new.",
        "Other changes are the same ones the cancer-awareness guide lists, because they are not specific to one tumor: weight loss you cannot explain, a smaller appetite, unusual tiredness, more drinking, or a dog who drops out of a walk they used to finish. None of these equals lymphoma. All of them are a poor fit for “let’s see next season.” Bring a note of when you first saw the change. Memory compresses time, and your vet will ask.",
        "The overview of common health issues in the breed is the wider map: hips, elbows, ears, skin, and cancer as a group. This page is the closer look at one of those cancers. If you are choosing a puppy, read it beside the breeder article, not instead of the hip and heart paperwork.",
      ],
      links: [
        {
          href: "/knowledge/cancer-awareness-in-goldens",
          label: "Cancer awareness in Golden Retrievers",
        },
        {
          href: "/library/common-health-issues",
          label: "Common health issues in Golden Retrievers",
        },
      ],
    },
    {
      heading: "When to get help urgently",
      paragraphs: [
        "A newly noticed lymph node can usually be a prompt daytime appointment. Some situations cannot. Collapse, pale gums, a swollen abdomen, labored breathing, or a dog who cannot stand are emergencies whatever the cause. They are the same signs the hemangiosarcoma page treats as a same-day hospital trip, because more than one disease can produce them, and because guessing wrong at home is how dogs lose time.",
        "Difficulty breathing, repeated vomiting with weakness, or a fever with a dog who will not get up also belongs on the phone with an emergency clinic, not in a search box. Tell them what you see. Let them tell you whether to come in.",
      ],
      bullets: [
        "Collapse, pale gums, a suddenly large belly, or hard breathing: go now.",
        "A new firm swelling under the jaw, in front of the shoulders, or behind the knees: call and be seen promptly.",
        "Unexplained weight loss, a lasting appetite change, or tiredness that is new: book a visit and write down the date you first noticed it.",
        "Do not start a leftover steroid, a human pain tablet, or a supplement stack while you wait. Those can change what the vet is able to learn from bloodwork.",
      ],
    },
    {
      heading: "What happens at the clinic, in outline",
      paragraphs: [
        "This site does not publish a treatment protocol, a drug name to ask for, or a survival time to hold onto. Lymphoma is a group of diseases under one word. Subtype, stage, and the dog’s other health problems change what a veterinarian recommends, and those facts come from samples and imaging, not from a breed page. What you can do before the visit is practical: fast the dog if the clinic asks you to, bring a list of medicines and diets, and bring another person if you are likely to miss half of what is said.",
        "Questions that help: What did you find, in words I can repeat to my family? What would you do next if this were your case to explain, not to sell? What is the goal of the next test? What would we be watching for at home that means come back today? If a referral to an oncologist is offered, ask what the oncologist adds that this visit cannot. Cost is a fair question. The insurance guide explains why a policy bought after a diagnosis does not rewind a pre-existing condition, which is a planning point for healthy dogs, not a comfort after the fact.",
      ],
      links: [
        {
          href: "/library/pet-insurance-basics",
          label: "Pet insurance basics for Golden owners",
        },
      ],
    },
    {
      heading: "Research, without turning it into hope you cannot use",
      paragraphs: [
        "Morris Animal Foundation’s Golden Retriever Lifetime Study exists because cancer is a central question in this breed. The Foundation describes it as a long project looking for nutritional, environmental, lifestyle, and genetic risk factors. Enrollment is closed. The FAQ states that dogs were enrolled from 2012 to 2015 and that the cohort reached 3,044. Public updates, including the Foundation’s 2026 summary, are where new findings belong. A social-media graphic that says the study “proved” a cause is not a substitute for the Foundation’s own page.",
        "GRCA’s health and research section is the club’s shelf for the articles above. Golden Chronicle is not part of GRCA, and citing the club is not an endorsement in either direction. If your dog is well, the useful habit is ordinary: know their normal energy and appetite, check for new lumps when you brush, and keep wellness visits. If your dog is ill, the useful habit is a veterinarian and a written plan. The senior-care article is the companion for the years when “normal” is already changing slowly, which is a different problem from a node that appeared this week.",
      ],
      links: [
        {
          href: "/library/senior-golden-care",
          label: "Caring for a senior Golden Retriever",
        },
        {
          href: "/library/choosing-a-breeder-or-rescue",
          label: "Choosing a Golden: responsible breeder or rescue",
        },
      ],
    },
  ],
};
