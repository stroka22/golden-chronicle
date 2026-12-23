import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const commonHealthIssues: LibraryArticle = {
  slug: "common-health-issues",
  title: "Common health issues in Golden Retrievers",
  description:
    "A plain-language guide to hip and elbow dysplasia, cancer risk, ear infections, and skin allergies in Golden Retrievers, and what to ask your veterinarian.",
  stage: "all",
  topic: "Health",
  published: "2026-12-06",
  updated: "2026-12-08",
  related: [
    "hemangiosarcoma",
    "lumps-and-bumps",
    "hot-spots",
    "hip-dysplasia",
    "obesity",
    "senior-golden-care",
  ],
  sources: [s.ofaHip, s.ofaElbow, s.ofa, s.grcaHealth, s.grcaParents, s.morrisStudy, s.morrisFaq, s.akcGrooming],
  sections: [
    {
      heading: "What this article can and cannot do",
      paragraphs: [
        "Golden Retrievers are generally sturdy, social dogs, and they are also a breed with a well-known list of health concerns. Hip and elbow dysplasia, several cancers, ear infections, and itchy skin come up again and again in breed-club education and in veterinary exams. Knowing the list helps you choose a puppy or a rescue dog with your eyes open, and it helps you notice a change early. It does not let you diagnose your dog from a webpage.",
        "Nothing here is a rate, a ranking, or a promise. Breed clubs and the Orthopedic Foundation for Animals publish screening information and, in OFA’s case, statistics that change as more dogs are evaluated. Those numbers describe dogs who were tested, not every Golden alive, and they are easy to quote out of date. This article explains what the conditions are and what responsible people do about them. Your veterinarian is the person who examines your dog.",
      ],
    },
    {
      heading: "Hip dysplasia",
      paragraphs: [
        "The Orthopedic Foundation for Animals describes canine hip dysplasia as a problem of an abnormally developed hip joint, and sometimes of cartilage damaged by trauma. Over time the cartilage loses thickness and elasticity, and movement hurts. OFA is careful about a point owners find confusing: you cannot predict from an X-ray alone when, or even whether, a dysplastic dog will limp. Some dogs with severe arthritic changes still run and play. Some dogs with mild X-ray changes are quite lame. Pain is a clinical question. The radiograph is one piece of it.",
        "OFA also notes that severity can be affected by environment, including calories and exercise. That is one reason the feeding and exercise articles emphasize lean growth and avoiding repetitive hard impact in puppies. Screening breeding dogs is a separate task from treating a pet. OFA grades hips as excellent, good, or fair (normal), borderline, or mild, moderate, or severe dysplasia. The Golden Retriever Club of America tells puppy buyers that final hip and elbow certification waits until a dog is 24 months old. A puppy’s parents can be checked. The puppy cannot receive a final hip clearance at eight weeks.",
        "For a pet, the practical signs are stiffness on rising, a bunny-hop gait, less desire to jump, or a limp that comes and goes. Any of those is a reason to book a veterinary visit, not a reason to start a joint supplement you chose from an ad. Your vet may recommend weight management, pain control, controlled exercise, further imaging, or referral. Breeding decisions use clearances. Living with a dog uses comfort. Both matter, and they are not the same conversation.",
      ],
      links: [
        { href: "/library/hip-dysplasia", label: "Hip dysplasia in Golden Retrievers" },
        { href: "/library/obesity", label: "Obesity as a disease" },
        { href: "/knowledge/hip-and-elbow-clearances-at-24-months", label: "Hip and elbow clearances at 24 months" },
      ],
    },
    {
      heading: "Elbow dysplasia",
      paragraphs: [
        "Elbow dysplasia is a general term. OFA describes three problems that can occur alone or together: a fragmented medial coronoid process of the ulna, osteochondritis of the medial humeral condyle, and an ununited anconeal process. The inherited traits behind them are not a single switch. Clinical signs are lameness that may stay subtle for a long time. OFA notes that no one can predict the age at which lameness will show, because genetics and environment, including the rate of weight gain and the amount of exercise, both play a part.",
        "Owners sometimes see a young dog who is slightly off in the front, turns a foot inward, or is reluctant to land from a jump. Mention them at the next visit, and sooner if the dog is consistently lame. As with hips, OFA does not certify a normal elbow until the dog is two years old, though earlier films can still inform a breeder. A pet with elbow pain needs a veterinary plan. A breeding dog needs a recorded evaluation. Asking for both parents’ elbow results is the step GRCA points buyers toward.",
      ],
      links: [{ href: "/library/elbow-dysplasia", label: "Elbow dysplasia in Golden Retrievers" }],
    },
    {
      heading: "Cancer risk",
      paragraphs: [
        "Cancer is part of an honest conversation about this breed. The Golden Retriever Club of America maintains health and research resources on the subject, and it is a reason the Morris Animal Foundation built the Golden Retriever Lifetime Study. The Foundation describes that study as a large, long-term project whose purpose is to identify nutritional, environmental, lifestyle, and genetic risk factors for cancer and other diseases in dogs. Its FAQ states that enrollment is closed: dogs were enrolled from 2012 to 2015, and the cohort reached 3,044 Goldens. The study follows those dogs. It is not a test you can sign your puppy up for, and it is not a verdict on any one dog.",
        "Hemangiosarcoma and lymphoma are among the cancers breed education discusses most often. A skin lump and a limp that does not match an injury have their own articles, because those are how mast cell tumors and bone tumors usually get found. This article will not assign any of them a percentage. Published figures vary with the population studied and the year, and a number without its methods is how rumors start. What you can do as an owner is ordinary and valuable. Know your dog’s normal energy, appetite, and gum color. Have lumps checked rather than watched for months. Call promptly for unexplained weight loss, a swelling that appears quickly, unusual tiredness, a cough, or lameness that does not match an obvious injury. Sudden collapse, pale gums, a swollen abdomen, or labored breathing is an emergency, whatever the cause. Go to a veterinary hospital. Do not search for reassurance first.",
        "No parental health clearance rules cancer out. GRCA’s screening expectations for breeding dogs focus on conditions that can be evaluated in the parents, such as hips, elbows, eyes, and heart. Ask your veterinarian what, if anything, to watch for in your dog, and write the answer down.",
      ],
      links: [
        { href: "/library/hemangiosarcoma", label: "Hemangiosarcoma in Golden Retrievers" },
        { href: "/library/lymphoma", label: "Lymphoma in Golden Retrievers" },
        { href: "/library/mast-cell-tumors", label: "Mast cell tumors in dogs" },
        { href: "/library/osteosarcoma", label: "Osteosarcoma in dogs" },
        { href: "/library/lumps-and-bumps", label: "Lumps and bumps: when to see a vet" },
        { href: "/knowledge/cancer-awareness-in-goldens", label: "Cancer awareness in Golden Retrievers" },
        { href: "/library/why-cancer", label: "Why do Goldens get cancer?" },
        { href: "/library/lifetime-study-guide", label: "The Golden Retriever Lifetime Study, a reader’s guide" },
      ],
    },
    {
      heading: "Ear infections",
      paragraphs: [
        "Golden ears are hanging and often heavily coated. That shape holds warmth and moisture. The AKC’s grooming guidance for the breed notes the practical result: these ears are susceptible to infection, and dogs who swim need checks more often because water sits deep in the canal. A weekly look is a fair habit. Lift the flap. The skin should not be red, thickened, or smelly. A little wax can be normal. A sweet or rotten odor, head shaking, scratching at the ear, or pain when you touch the flap is not a wait-and-see problem.",
        "Do not pour vinegar, alcohol, or a leftover human drop into an ear. If the eardrum is damaged, the wrong liquid does harm. Your veterinarian can show you how to clean an ear that is merely dirty and can diagnose whether an infection is yeast, bacteria, or a foreign body such as a grass awn. Recurring infections are often a clue to allergies, which are the next section, or to a swimming and drying routine that needs to change. Drying the ear after a swim, which the grooming article describes, is prevention. It is not treatment for an ear that already hurts.",
      ],
      links: [{ href: "/library/ear-infections", label: "Ear infections in Golden Retrievers" }],
    },
    {
      heading: "Skin allergies",
      paragraphs: [
        "Itchy skin in Goldens is common enough that “they’re just a scratchy breed” becomes a family saying. Sometimes that itch is fleas, a contact irritation, a food reaction, or environmental allergy. Sometimes it is infection that moved in because the skin barrier was already inflamed. You cannot sort those causes by looking at a bald spot. Chronic ear infections, paw licking that stains the fur reddish, rashes in the armpits and groin, and scratching that wakes the dog at night are all reasons to make an appointment.",
        "Over-the-counter antihistamines, coconut oil, and a new grain-free bag are not a diagnostic plan. Some dogs do improve with a diet trial, and that trial only means something if it is the right food, for long enough, with no other treats, under veterinary direction. Flea control matters even when you have not seen a flea. Secondary infections need to be treated or the itch will not stop. Your vet may talk about allergy testing, immunotherapy, or medications that reduce itch while you work on the cause. Ask what success looks like and how soon you should call if the dog is not more comfortable. A Golden who is itchy all year is not “just shedding.” A hot, oozing patch that spreads in a day is a hot spot, and it gets its own call.",
      ],
      links: [
        { href: "/library/allergies-and-itchy-skin", label: "Allergies and itchy skin in Golden Retrievers" },
        { href: "/library/hot-spots", label: "Hot spots" },
      ],
    },
    {
      heading: "How to use a wellness visit",
      paragraphs: [
        "Bring a short list: weight trend, appetite, energy, any limp, any new lump, ear odor, and how often you brush. Ask which screening fits this dog’s age, and what an emergency looks like for the conditions your vet worries about. If you are considering insurance, ask which records to keep. The insurance article explains why pre-existing conditions surprise people.",
        "If you are still choosing a dog, read the breeder-and-rescue article next and ask for the parents’ hip, elbow, eye, and heart evaluations when a litter is the path you are on. Clearances reduce risk for specific inherited diseases. They do not make a puppy immune to ears, allergies, or cancer. A rescue dog may arrive with a known orthopedic or skin history, which can be an advantage: you can plan, instead of hoping. Either way, the veterinarian you choose in the first week will know more about your dog than any breed overview, including this one.",
      ],
    },
  ],
};
