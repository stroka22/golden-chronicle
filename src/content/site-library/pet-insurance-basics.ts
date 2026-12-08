import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const petInsuranceBasics: LibraryArticle = {
  slug: "pet-insurance-basics",
  title: "Pet insurance basics for Golden owners",
  description:
    "How pet insurance generally works, what pre-existing conditions and waiting periods mean, and the questions the NAIC suggests you ask before you buy a policy.",
  stage: "all",
  topic: "Planning",
  published: "2026-12-06",
  updated: "2026-12-07",
  related: ["cost-of-owning-a-golden-retriever", "common-health-issues", "choosing-a-breeder-or-rescue", "end-of-life-and-memorials"],
  sources: [s.naicPetInsurance, s.naicConsumer, s.avmaPetOwners],
  sections: [
    {
      heading: "What you are actually buying",
      paragraphs: [
        "Pet insurance is a contract about veterinary bills, not a club and not a coupon book. The National Association of Insurance Commissioners describes it as similar in spirit to health insurance and, technically, a property and casualty policy. Policies come with exclusions, deductibles, limits, and different levels of coverage. NAIC notes that companies commonly sort products into accident-only, accident-and-illness, and wellness coverage. Those are not three names for the same thing. Accident-only policies are narrow. Wellness plans often pay for routine care and are not a substitute for illness coverage. Some products marketed beside insurance are discount programs, not insurance at all.",
        "This article does not recommend a company, a price, or a slogan. Golden Chronicle does not sell insurance and does not link to insurers here. Prices vary with the animal, the breed, the age, where you live, and the deductible and limits you choose. Anyone who quotes you a “typical Golden premium” without looking at a policy is guessing. Read the form. The NAIC’s consumer guidance exists because the details are where people are surprised.",
      ],
    },
    {
      heading: "How a claim usually works",
      paragraphs: [
        "Most policies reimburse you after you have paid the veterinarian. NAIC explains that some companies use a benefit schedule, paying a set amount for a condition, and others reimburse a percentage of what you spent. You may also have a deductible and a copay. A few arrangements pay the clinic directly. Assume you need a way to pay the bill on the day unless your policy and your clinic have told you otherwise. Insurance is a poor emergency plan if the only money available is the reimbursement that arrives next month.",
        "An annual limit, a per-condition limit, or a lifetime limit changes the meaning of “covered.” Cancer care, surgery, and a long illness are exactly the bills families hope insurance will touch, and they are also the bills that run into a cap. Ask what the limit is in dollars, whether it resets, and whether a condition you claimed this year can be claimed again next year. NAIC warns that some companies treat a condition claimed during the term as pre-existing at renewal. That sentence is worth reading twice in any policy you are considering.",
      ],
    },
    {
      heading: "Pre-existing conditions, waiting periods, and breed",
      paragraphs: [
        "NAIC states that most pet insurers exclude pre-existing conditions, and that hereditary or congenital conditions are often excluded or limited as well. A pre-existing condition is generally something that began, or showed signs, before coverage started or during a waiting period. For a Golden Retriever, that definition matters. Ear infections, allergies, limps, and lumps are part of ordinary life with the breed. If they are already in the medical record, a new policy may not pay for them. This is the practical reason to consider insurance before the first problem is written down, not after the vet has diagnosed it.",
        "Waiting periods are the gap between enrollment and the day coverage begins. Accident, illness, and orthopedic waiting periods are often different lengths. A cruciate ligament tear during an orthopedic waiting period is a classic unpleasant surprise. Hereditary conditions may be excluded entirely, covered after a longer wait, or covered only if the policy says so. Hip and elbow disease, discussed in the health article, are the sort of topic you should search for by name in the policy, not under a cheerful summary. Age limits exist too. Some insurers will not start a policy after a certain birthday, and premiums often rise as a dog ages. Ask before you assume you can “add it later.”",
      ],
    },
    {
      heading: "What is often left out",
      paragraphs: [
        "NAIC’s consumer article lists exclusions that vary by policy and by breed: preventive care, dental care that is not tied to an accident, behavioral treatment, elective procedures, and some hereditary or congenital conditions. A Golden who needs a dental cleaning for periodontal disease may find that the cleaning is not covered. A puppy’s spay or neuter may not be covered. Exam fees are sometimes excluded even when the illness itself is covered, which changes the arithmetic of a routine sick visit. Prescription diets and supplements are their own question.",
        "Wellness add-ons that reimburse vaccines and annual exams can be convenient and can also cost more than the care. Compare the annual price of the add-on with what your clinic actually charges. The NAIC has also adopted a Pet Insurance Model Act whose consumer-facing themes include a clear distinction between wellness programs and insurance. If a salesperson blurs that line, ask them to point to the insurance contract, not the brochure.",
      ],
    },
    {
      heading: "Questions worth asking before you pay",
      paragraphs: [
        "The NAIC consumer guidance includes a checklist. Use it. Can you choose any veterinarian, or is there a network? What is the deductible, and is it annual or per condition? What percentage is reimbursed? Is there a dollar limit? Are prescription drugs covered? Are exam fees covered? Is there a waiting period, and is it longer for orthopedic conditions? Does a condition stay covered at renewal? How are pre-existing and chronic conditions defined? How long do claims take to pay? Does the policy cover dental illness, or only a broken tooth from an accident? What end-of-life costs, if any, are included?",
        "Ask for a sample policy, not a summary page. Search it for “hereditary,” “bilateral,” “waiting period,” and “pre-existing.” Bilateral conditions matter when a problem in one knee or one ear is later used to exclude the other side. Confirm the seller is licensed to sell insurance in your state. NAIC suggests contacting your state insurance department if you are unsure. A social-media code is not a regulator.",
      ],
    },
    {
      heading: "Insurance, savings, and the decision itself",
      paragraphs: [
        "Insurance is optional. Some families insure and also keep a savings cushion for deductibles and exclusions. Some self-fund and accept that a large bill will be a large bill. The worst arrangement is assuming you are covered and discovering the exclusion at the clinic door. Estimate, honestly, what you could pay on a bad week. Then read one accident-and-illness policy closely enough to see whether it would have helped with the conditions Goldens actually see: a skin workup, an ear that recurs, a limp that needs imaging, a dental, a surgery, a cancer diagnosis. If the policy excludes the things you are afraid of, it is not the policy you think it is.",
        "Keep records either way. Vaccine history, invoices, and notes from visits are what you will need for a claim and what a new vet will ask for if you move. The American Veterinary Medical Association’s pet-owner resources can help you prepare questions for the clinic. They will not choose your deductible. If you already have a policy, read the renewal each year. Terms change, and a dog’s medical history changes, and the intersection of those two is the whole product.",
      ],
    },
    {
      heading: "A sourced guide on this site",
      paragraphs: [
        "Golden Chronicle also publishes a Golden Retriever pet insurance guide. It lines up published research figures and official plan terms, each with its source and date. It does not calculate a premium, and it does not rank a policy. This article still does not link out to insurers. A price, an exclusion, and a waiting period still have to be read in a policy.",
      ],
      links: [
        { href: "/tools/pet-insurance", label: "Golden Retriever pet insurance guide" },
        { href: "/library/insurance-waiting-periods", label: "Pet insurance waiting periods" },
        { href: "/library/pre-existing-conditions", label: "Pre-existing conditions" },
        { href: "/library/emergency-fund", label: "An emergency fund" },
      ],
    },
  ],
};
