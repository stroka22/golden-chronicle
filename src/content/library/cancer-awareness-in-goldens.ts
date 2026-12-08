import { sources } from "@/content/sources";
import type { Article } from "@/content/types";

export const cancerAwarenessInGoldens: Article = {
  slug: "cancer-awareness-in-goldens",
  title: "Cancer awareness in Golden Retrievers",
  summary:
    "Goldens are known to be at higher risk of certain cancers, including hemangiosarcoma and lymphoma. What that means day to day, the changes worth a call to your vet, and the research looking for answers.",
  stage: "adult",
  reviewed: "2026-12-06",
  readingMinutes: 3,
  sections: [
    {
      heading: "A hard subject, held gently",
      paragraphs: [
        "No one likes to think about cancer, least of all in a dog who seems made of sunshine. But Golden Retrievers are known to be at higher risk of certain cancers, among them hemangiosarcoma, a cancer of the cells that line blood vessels, and lymphoma, a cancer of the lymphatic system. Knowing this is not a reason for fear. It is a reason for attention.",
        "The breed community talks about it openly. The Golden Retriever Club of America (GRCA) includes articles such as “Understanding Cancer in Golden Retrievers” and a two-part series on hemangiosarcoma on its Health & Research page. GRCA is also clear that Goldens are not routinely screened for cancer, so no health clearance on a puppy’s parents can rule it out.",
      ],
    },
    {
      heading: "Changes worth a call to your vet",
      paragraphs: [
        "Many of these changes have causes other than cancer. They are simply reasons not to wait and see. Tell your veterinarian if you notice:",
      ],
      bullets: [
        "A new lump or bump, or one that grows or changes. Only your vet can tell what a lump is.",
        "Swelling under the jaw, in front of the shoulders, or behind the knees.",
        "Weight loss you cannot explain, or a change in appetite.",
        "Unusual tiredness, or less interest in walks and play.",
        "A cough, trouble breathing, a sore that does not heal, or lameness that does not settle.",
      ],
    },
    {
      heading: "When it is an emergency",
      paragraphs: [
        "Sudden weakness or collapse, pale gums, a swollen belly, or labored breathing need help straight away, whatever the cause. Call your vet or the nearest emergency clinic immediately.",
      ],
    },
    {
      heading: "Everyday habits that help",
      paragraphs: [
        "Regular wellness visits give your vet a baseline and a chance to notice changes early, so ask how often your Golden should be seen at their age. At home, a weekly brushing session doubles as a hands-on check. When you find a lump, note where it is, roughly how big it is, and the date, and share that with your vet. A Chronicle’s private health history is one tidy place to keep those notes.",
      ],
    },
    {
      heading: "The Golden Retriever Lifetime Study",
      paragraphs: [
        "Between 2012 and 2015, Morris Animal Foundation enrolled 3,044 Golden Retrievers from across the United States in its Golden Retriever Lifetime Study, which the Golden Retriever Foundation calls one of the largest, most comprehensive prospective canine health studies in the country. The study follows those dogs through their lives, gathering health information from their owners and veterinarians every year, and it is closed to new dogs.",
        "Its aim, as the Golden Retriever Foundation describes it, is to identify the nutritional, environmental, lifestyle, and genetic risk factors for cancer and other diseases in dogs. Morris Animal Foundation shares what the study is learning in public updates, including its 2026 update, “What the Golden Retriever Lifetime Study Tells Us About Dog Health.”",
      ],
    },
    {
      heading: "The Golden Retriever Foundation",
      paragraphs: [
        "The Golden Retriever Foundation supports scientific research into canine health, with a special emphasis on Golden Retrievers. It is a Gold Sponsor of the Lifetime Study, works alongside the AKC Canine Health Foundation and Morris Animal Foundation, and has sponsored a clinical trial of a vaccine for hemangiosarcoma.",
      ],
    },
    {
      heading: "If the news is hard",
      paragraphs: [
        "If your Golden is diagnosed with cancer, your vet may refer you to a veterinary oncologist. Ask every question you have, about options, about comfort, and about what each path would mean for your dog’s days. There is no single right choice, only the one that is right for your dog and your family, made with good advice.",
      ],
    },
  ],
  sources: [sources.grcaHealth, sources.grcaParents, sources.morrisFaq, sources.morrisUpdate2026, sources.grfResearch],
  links: [
    {
      href: "/library/hemangiosarcoma",
      label: "Hemangiosarcoma in Golden Retrievers",
      description: "What the cancer is, what the 1998 GRCA survey reported, and which signs are an emergency.",
    },
    {
      href: "/library/lymphoma",
      label: "Lymphoma in Golden Retrievers",
      description: "How lymphoma differs from hemangiosarcoma, and which swellings are worth a prompt visit.",
    },
  ],
  related: ["quality-of-life-and-saying-goodbye", "grooming-and-shedding"],
};
