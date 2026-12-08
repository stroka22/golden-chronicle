import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const hypothyroidism: LibraryArticle = {
  slug: "hypothyroidism",
  title: "Hypothyroidism in Golden Retrievers",
  description:
    "What GRCA and OFA say about low thyroid hormone in Goldens, the coat and weight changes owners notice, why a single blood test is easy to misread, and when it is an emergency.",
  stage: "adult",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["common-health-issues", "allergies-and-itchy-skin", "grooming-and-shedding", "ear-infections"],
  sources: [s.grcaThyroid, s.ofaThyroid, s.akcHypothyroid, s.grcaParents],
  faqs: [
    {
      question: "Do Golden Retrievers get hypothyroidism more often than other dogs?",
      answer:
        "GRCA’s hypothyroidism page says low thyroid hormone is the most common endocrine disease of dogs and is much more common in some breeds, including Golden Retrievers. The club’s first breed health survey, which it cites as Glickman and colleagues, 1998 to 1999, found that about one in four of members’ Goldens developed hypothyroidism over their lives. That is that survey, not a current census.",
    },
    {
      question: "Can I tell from a dull coat that my dog is hypothyroid?",
      answer:
        "No. GRCA lists coat thinning, a sparse tail, weight gain, and lower energy among possible signs, and it also says the signs overlap other diseases. AKC’s overview says diagnosis needs blood tests read against the whole dog, because illness and some medicines can lower a thyroid number in a dog who is not hypothyroid.",
    },
    {
      question: "Does an OFA thyroid number stay valid for life?",
      answer:
        "GRCA says an OFA thyroid certificate reflects a moment in time. A dog can test normal and develop hypothyroidism months or years later. OFA describes autoimmune thyroiditis as tending to show clinical signs between about 2 and 5 years of age, and notes that the antibody marker can appear before the dog looks sick.",
    },
    {
      question: "When is thyroid disease an emergency?",
      answer:
        "GRCA describes a rare, severe form called myxedema coma: very low body temperature, serious metabolic and heart disturbances, and coma. That is an emergency. Ordinary coat changes are a scheduled visit. Collapse, extreme weakness, or a dog who is cold and unresponsive is not.",
    },
  ],
  sections: [
    {
      heading: "A slow disease that looks like ordinary middle age",
      paragraphs: [
        "The thyroid gland sits in the neck, near the larynx. Its hormones set the pace of metabolism and help with temperature control. The Golden Retriever Club of America’s hypothyroidism page says low thyroid hormone is the most common endocrine disease of dogs, and that breeders rank it among the important health conditions of purebred dogs. Published figures the page cites, from a veterinary textbook, put the rate in dogs generally somewhere between 1 in 156 and 1 in 500. The club then says the disease is much more common in some breeds, Golden Retrievers included. Its first breed health survey, cited as Glickman and colleagues, 1998 to 1999, indicated that over a lifetime about one in four of members’ Goldens developed hypothyroidism.",
        "Hold that fraction the way this site holds other survey numbers. It describes the dogs in that survey. It is not a promise that one puppy in a litter of four will need thyroid medicine. It is a reason to know the signs, and a reason not to be surprised if a middle-aged Golden’s bloodwork includes a thyroid panel. It is not something you can confirm with a photograph of a thin tail.",
      ],
    },
    {
      heading: "What owners actually notice",
      paragraphs: [
        "GRCA’s list is practical. Affected dogs often gain weight. The coat may become thin and brittle. The tail is a common place to see it: the plume thins until people call it a “rat tail.” As the disease goes on, the skin can thicken with fluid, and the face can take on what the page calls a tragic expression. Body temperature may run low, so the dog seeks warm places. Many dogs are less active. Some trainers have reported that the dog is harder to train. A few dogs become irritable, and the page cites reports in which behavior improved after the hypothyroidism was diagnosed and treated. Those behavior reports are not a reason to medicate a grumpy dog without a diagnosis.",
        "The American Kennel Club’s overview, drawing on a veterinary internist, puts Golden Retrievers on a list of breeds that appear to be at higher risk, and it names the signs clinicians hear most: weight gain without a matching appetite change, a reduced appetite in some dogs, lethargy, symmetrical hair loss on the torso and tail, and infections of the skin and ears. Recurrent ear infections are also on the ear-infection page of this site, because allergy, moisture, and thyroid disease can all sit behind the same smell. You will not sort them at home.",
        "GRCA is plain that most cases are subtle, which is why diagnosis is delayed. The signs look like other diseases. The rare severe form is the opposite of subtle. The club describes myxedema coma: very low body temperature, severe metabolic and heart problems, and coma. That is an emergency, not a coat problem. It is uncommon. Knowing the name means you do not try to warm a collapsed, unresponsive dog on the couch and check again in the morning.",
      ],
      links: [
        {
          href: "/library/ear-infections",
          label: "Ear infections in Golden Retrievers",
        },
        {
          href: "/library/grooming-and-shedding",
          label: "Grooming and shedding",
        },
      ],
    },
    {
      heading: "Why the blood test is not a home project",
      paragraphs: [
        "GRCA says diagnosis usually involves a panel of blood tests, and that interpretation is complex enough that a veterinarian should do it, sometimes with an endocrinologist. A low thyroid number in a dog who is sick with something else, or who is on certain medicines, can mislead. AKC’s article walks through the same caution in a clinician’s voice: a total T4 is often the first measurement, and a normal result makes hypothyroidism unlikely; a low result is not the whole answer, because other illness and some drugs can push it down. Free T4 and thyroid-stimulating hormone are further measurements. The article says a high TSH together with low T4 and free T4 is strong evidence, and that a dog can still be hypothyroid when TSH is not high, if the rest of the picture fits. This page is not a key for you to interpret a printout. It is a reason to let the clinic do it.",
        "OFA will issue a certificate for normal thyroid function when an approved lab follows its procedure. GRCA’s warning belongs next to that certificate: the result is a moment in time. Hypothyroidism can arrive months or years later. OFA describes autoimmune thyroiditis, a common underlying process, as variable in onset and tending to show clinical signs at about 2 to 5 years of age. The marker it discusses, thyroglobulin autoantibody, can appear before the dog looks unwell. A normal thyroid test on a one-year-old breeding dog is useful information. It is not a lifetime clearance in the way a final hip grade is often treated.",
        "GRCA’s parent-screening page is about hips, elbows, eyes, and heart. Thyroid testing is discussed on its own page, and the clearance guide on this site notes that hypothyroidism is among the conditions that are not part of the routine parental screen the way hips are. Ask a breeder what they do know. Do not treat a missing thyroid number as a scandal, and do not treat a normal one as a guarantee.",
      ],
      links: [
        {
          href: "/knowledge/reading-a-health-clearance",
          label: "Reading a health clearance",
        },
      ],
    },
    {
      heading: "What treatment looks like, without a dose",
      paragraphs: [
        "GRCA says most cases are readily treated if they are caught before secondary problems, such as the rare atherosclerosis the page discusses, have set in. Treatment usually means daily thyroid hormone replacement for the rest of the dog’s life, given under a veterinarian, because too little and too much hormone both cause harm. The page names levothyroxine as the medicine usually used. Naming it is not an instruction to buy it. Dose, brand, and rechecks are the veterinarian’s job, and a dog who does not improve may have been misdiagnosed. AKC notes that misdiagnosis happens and that those dogs typically fail to respond, which is a prompt for more testing rather than a higher dose chosen at home.",
        "Coat and weight changes take time to move in either direction. Ask what “better” should look like in a month and in three months, and which blood test will be repeated. Ask whether the ear or skin infections should be treated on their own while the hormone level is corrected. The allergy article is the other half of a dog who is itchy and bald in patches. Thyroid disease does not rule allergy out, and allergy does not rule thyroid disease out.",
      ],
      links: [
        {
          href: "/library/allergies-and-itchy-skin",
          label: "Allergies and itchy skin in Golden Retrievers",
        },
      ],
    },
    {
      heading: "When to get help urgently",
      paragraphs: [
        "A dull coat and a few extra pounds are a wellness conversation. Collapse, extreme weakness, a body that feels cold, vomiting with listlessness, or a dog you cannot rouse is an emergency, whether or not thyroid disease is already on the chart. If your dog is already on thyroid medicine and suddenly becomes restless, pants constantly, or drinks and urinates far more than usual, call the prescribing clinic. Those can be signs the dose is too high, or signs of a different illness. Do not adjust the tablet because a forum said the number on the bottle was low.",
        "Bring the medicine bottle to every visit. The name, the strength, and the time of day you give it change how a blood result is read. A missed week of pills before a recheck produces a number that does not describe the plan you thought you were following.",
      ],
      bullets: [
        "Collapse, unresponsiveness, or a dog who is profoundly weak and cold: go now.",
        "A dog on thyroid medicine who is suddenly agitated, panting, or drinking excessively: call the clinic that prescribed it.",
        "Weight gain, a thinning tail, symmetrical hair loss, or repeated skin and ear infections: book a visit and ask whether a thyroid panel belongs in the workup.",
        "Do not start hormone from a previous dog’s bottle. The diagnosis and the dose are individual.",
      ],
    },
    {
      heading: "The rest of the picture",
      paragraphs: [
        "Hypothyroidism sits beside the other middle-age problems Golden owners track: weight, ears, skin, and the cancers discussed on their own pages. None of them explains all the others. A dog can be overweight because the portions crept up, which the lean-living guide is about, and a dog can be overweight because the thyroid slowed down. The scale does not say which. Your veterinarian, with the history and the bloodwork, can.",
        "If you are choosing a puppy, a parent’s thyroid result is additional information, not a substitute for hips, elbows, eyes, and heart. If you live with an adult Golden, a yearly exam is the moment to mention a coat that changed, a tail that thinned, or an energy level that dropped without a change in the walks. The common-health overview is the map of what else to mention while you are there.",
      ],
      links: [
        {
          href: "/knowledge/weight-exercise-and-lean-living",
          label: "Lean living: weight and exercise",
        },
        {
          href: "/library/common-health-issues",
          label: "Common health issues in Golden Retrievers",
        },
      ],
    },
  ],
};
