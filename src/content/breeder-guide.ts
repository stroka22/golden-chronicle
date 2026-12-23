import type { Source } from "@/content/types";
import { grcaClubsSource } from "@/content/member-clubs";

export const breedersPath = "/golden-retriever-breeders";
export const breedersTitle = "Finding a Responsible Golden Retriever Breeder";
export const breedersReviewed = "2026-12-07";
export const breedersDescription =
  "How GRCA says to look for a responsible Golden Retriever breeder, which health clearances to read, and a state-by-state list of GRCA member clubs and their referral pages. Not a list of breeders, and not an endorsement.";

const grca = "Golden Retriever Club of America";
const ofa = "Orthopedic Foundation for Animals";

export const breederSources = [
  {
    title: "GRCA Code of Ethics",
    publisher: grca,
    url: "https://grca.org/about-the-breed/grca-code-of-ethics/",
  },
  {
    title: "Health Screenings for the Parents of a Litter",
    publisher: grca,
    url: "https://grca.org/about-the-breed/health-research/health-screenings-for-the-parents-of-a-litter/",
  },
  {
    title: "Selecting a Breeder",
    publisher: grca,
    url: "https://grca.org/find-a-golden/about-breeders/selecting-a-breeder/",
  },
  {
    title: "Find a Golden",
    publisher: grca,
    url: "https://grca.org/find-a-golden/",
  },
  {
    title: "DNA Health Testing Summary Guidance",
    publisher: grca,
    url: "https://grca.org/wp-content/uploads/2022/08/HG-DNA-Testing-Summary.pdf",
  },
  grcaClubsSource,
  {
    title: "Orthopedic Foundation for Animals",
    publisher: ofa,
    url: "https://ofa.org/",
  },
  {
    title: "Search for Animal Records",
    publisher: ofa,
    url: "https://ofa.org/advanced-search/",
  },
  {
    title: "Companion Animal Eye Registry (CAER)",
    publisher: ofa,
    url: "https://ofa.org/diseases/eye-disease/",
  },
] as const satisfies readonly Source[];

export const breederFaqs = [
  {
    question: "Does this page list individual breeders?",
    answer:
      "No. It explains what the Golden Retriever Club of America asks of breeders, then links to GRCA member clubs and the referral or contact pages on those clubs’ own sites. It does not name breeders, and a club link is not an endorsement of any person.",
  },
  {
    question: "Which health clearances does GRCA ask to see on the parents?",
    answer:
      "For dogs living in the United States, GRCA’s Code of Ethics asks for hips from OFA or PennHIP at 24 months or older, elbows from OFA at 24 months or older, a heart report from a veterinary cardiologist at 12 months or older, and an eye report from a veterinary ophthalmologist within 12 months of a breeding. Those reports should be in a public database. DNA tests are additional. They do not replace hips, elbows, heart, or eyes.",
  },
  {
    question: "How do I look a parent dog up?",
    answer:
      "GRCA says to search the Orthopedic Foundation for Animals database with the dog’s full registered name, spelled exactly, or with the registration number. OFA’s public search is at ofa.org/advanced-search. A breeder who has done the screenings should be willing to give you those numbers. A dog who is missing may never have been screened, or the owner may not have released an abnormal result.",
  },
  {
    question: "Is a club referral a guarantee?",
    answer:
      "No. A referral is an introduction. You still read the clearances, visit when you can, and read the contract. GRCA’s own selecting-a-breeder page says a website is a weak way to tell a careful breeder from a puppy mill.",
  },
] as const;

export const breederSections: {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}[] = [
  {
    heading: "Start with a local GRCA club",
    paragraphs: [
      "The Golden Retriever Club of America does not publish a national list of approved breeders. Its Find a Golden pages tell buyers to read about the breed first, then contact a local member club’s puppy referral. The club list and map on grca.org are the source for the directory at the bottom of this page. Each card links to that club’s own site. Where the club publishes a referral page, the card uses it. Where it does not, the card says so and links to the club’s site or contact page.",
      "A referral volunteer can tell you which members currently meet that club’s rules and whether anyone expects a litter. The volunteer is not a store. GRCA’s materials describe responsible breeders as people who plan litters, socialize puppies, ask about your home, and stay available after the puppy leaves. Membership in GRCA is part of the picture the club itself describes. It is not, by itself, proof that a particular litter was screened.",
    ],
  },
  {
    heading: "What the Code of Ethics asks",
    paragraphs: [
      "GRCA’s Code of Ethics is a guideline for members, not a statute. New members agree to it when they join, and members reaffirm it when they renew. The code says breeding dogs should have a stable, friendly, trainable temperament, conformation typical of the breed, and overall good health, and that they are generally not physically and mentally mature until about two years of age.",
      "Members are expected to be honest with buyers, including saying when a screening was not done, and to disclose major health or temperament problems. The code says members should not sell dogs at auction or to brokers or commercial dealers. It also says a breeder should be prepared to take a dog back, or help find it another home, at any point in the dog’s life. Written contracts for sales, stud service, and leases are encouraged, including limited registration or a non-breeding agreement when that fits the puppy.",
    ],
  },
  {
    heading: "Hips, elbows, heart, and eyes",
    paragraphs: [
      "For dogs living in the United States, the code names four reports and says they should be in a public database. Hips: an OFA report or a PennHIP evaluation at 24 months or older. PennHIP results are not published automatically, so the code says those results should still be recorded in an approved database. Elbows: an OFA report at 24 months or older. Heart: a report, at 12 months or older, from a diplomate of the American College of Veterinary Internal Medicine in cardiology. The code’s word is “Diplomat.” Eyes: a report from a diplomate of the American College of Veterinary Ophthalmology, done within 12 months before a breeding. Dogs who produce puppies should keep having yearly eye exams for life.",
      "GRCA’s parent-screening page says the same exams in plainer language and tells buyers to verify “hip, elbow, eye, and heart certified” in the OFA database rather than trust the phrase. It also says eye exams should be certified by the Canine Eye Registration Foundation (CERF) or by OFA, and that they expire 12 months after the exam. OFA’s current eye program is the Companion Animal Eye Registry, CAER. OFA says CAER exams are done by board-certified veterinary ophthalmologists. A passing eye number is a snapshot of what the ophthalmologist could see that day. It is not a promise about pigmentary uveitis later in life, which is why GRCA wants the yearly recheck.",
      "Final hip and elbow numbers wait until the dog is 24 months old. A younger parent can have only a preliminary orthopedic reading. Clearances on the grandparents are extra information, not a substitute for the parents. None of this rules out cancer or the many conditions that have no pre-breeding test. The library articles linked below walk through PennHIP and OFA, hip dysplasia, elbow dysplasia, and subvalvular aortic stenosis one disease at a time.",
    ],
  },
  {
    heading: "How to look a dog up",
    paragraphs: [
      "Ask for the registered name and the registration number of the sire and of the dam. On OFA’s search page, search that name with the spelling the breeder gave you, or search the number. Read the hip, elbow, heart, and eye lines, and the dates. An eye clearance from three years ago is not current under GRCA’s 12-month rule. A hip number on a dog who was under two years old is not a final certification.",
      "OFA says normal results submitted since 1974 are in the public search, and abnormal results appear when the owner allowed them to be released. If a dog is not listed, OFA says it is fair to assume the dog was not screened there, or that an abnormal result was not released. A careful breeder will help you find the record. A breeder who will not give you a name or a number is asking you to skip the only check GRCA tells buyers to do themselves.",
    ],
  },
  {
    heading: "DNA tests, including ichthyosis, PRA, and NCL",
    paragraphs: [
      "DNA tests do not replace the hip, elbow, heart, or eye exams. GRCA’s Health and Genetics summary says there is no established DNA test for hip dysplasia, elbow dysplasia, or the common inherited heart diseases of Goldens, and none for most inherited eye diseases. The tests that do exist are for specific genes.",
      "The code names prcd-PRA, GR-PRA1, and ichthyosis as examples. The DNA summary names Golden Retriever Ichthyosis 1 (ICH1), a second ichthyosis form (ICH2), prcd-PRA, GR-PRA1, and GR-PRA2. ICH1 is the common Golden form of ichthyosis. Buyers sometimes see other abbreviations on lab reports. The name to match against GRCA’s summary is ICH1, not a label the club’s summary does not use. GR-PRA1 and GR-PRA2 are forms of progressive retinal atrophy that can end in blindness. prcd-PRA is another. GRCA’s parent-screening page says a carrier of PRA may be bred to a dog who has tested normal, and that those puppies are not at elevated risk of the disease.",
      "The same summary says neuronal ceroid lipofuscinosis, NCL, is progressive and fatal, and that ideally every Golden used for breeding is tested for the Golden Retriever form. It also says carriers should be disclosed and kept from producing affected puppies. For recessive diseases in general, the committee’s tip is that affected puppies are avoided when at least one parent is clear. The committee does not recommend dropping every carrier from the breed, because that shrinks genetic diversity. Ask what the parents’ results were. A puppy’s own DNA test, if the breeder did one, is a different document from the parents’ clearances.",
    ],
  },
  {
    heading: "Questions, contracts, and red flags",
    paragraphs: [
      "GRCA’s selecting-a-breeder page says to talk before you visit, because a cute puppy is a bad time to start the questions. The questions it wants you to ask include whether both parents’ hip, elbow, eye, and heart results can be checked at OFA, whether there is a written contract you can read first, whether the breeder belongs to GRCA or a local Golden club, how the puppies are socialized, how many litters the breeder has in a typical year, and whether you may visit and meet the dogs. It also tells you to ask about temperament, skin, digestion, seizures, lameness, eye disease, and ichthyosis or PRA in the parents and their close relatives. A good breeder asks you questions too: who is home, who else lives there, and what you expect the dog to do all day.",
      "Read the contract before you agree. Companion puppies are often sold on limited registration, which means a litter from that dog would not be AKC-registerable. Spay and neuter timing is part of many contracts. GRCA notes that early neutering and later neutering each carry a mix of health effects, and it tells buyers to learn that and then check that the contract does not lock in a choice they do not want. Co-ownership can tie you to show or breeding obligations for years. Decline it unless you actually want those obligations.",
      "The flags in GRCA’s own materials are specific. The code says not to sell at auction or to brokers or commercial dealers. The selecting-a-breeder page says a website is a poor way to tell a careful breeder from a puppy mill, and that a visit is the usual way to see the dogs. A guarantee that pays you only if you return the dog is a weak promise, because most owners will not give the dog back. Silence about health in the line is the opposite of the disclosure the code asks for. Find a Golden says buying a Golden should not be an impulse. A person who wants a deposit today, will not let you meet the parents or the puppies where they live, and will not give you registration numbers, is failing the checks those pages describe.",
    ],
  },
  {
    heading: "Price",
    paragraphs: [
      "This page does not give a price range. The GRCA pages used here do not publish one, and a number from an advertisement would not tell you whether the parents were screened. A higher fee is not evidence of clearances. Ask what the fee includes, then read the OFA records. The library article on the cost of living with a Golden is about the years after you bring the dog home, not a puppy price list.",
    ],
  },
];
