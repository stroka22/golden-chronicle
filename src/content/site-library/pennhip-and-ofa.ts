import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const pennhipAndOfa: LibraryArticle = {
  slug: "pennhip-and-ofa",
  heroImage: {
    src: "/images/articles/golden-retriever-healthy-vet-hip-checkup.webp",
    alt: "A calm Golden Retriever sitting on an exam mat while a veterinarian in green scrubs gently examines its leg",
    caption: "A calm veterinary check-up for a Golden Retriever.",
  },
  title: "PennHIP and OFA hip screening",
  description:
    "How PennHIP’s distraction index differs from an OFA hip grade, why a CHIC number is not a passing score, and what GRCA accepts on the parents of a litter.",
  metaTitle: "PennHIP vs OFA Hip Screening for Dogs · Golden Chronicle",
  metaDescription:
    "PennHIP vs OFA: how the distraction index differs from an OFA hip grade, why a CHIC number is not a passing score, and what GRCA accepts.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-25",
  related: ["hip-dysplasia", "choosing-a-breeder-or-rescue", "elbow-dysplasia", "common-health-issues"],
  sources: [s.pennhipWhat, s.pennhipLaxity, s.ofaHip, s.ofaChic, s.grcaParents, s.grcaEthics],
  faqs: [
    {
      question: "Does a PennHIP number replace an OFA grade?",
      answer:
        "GRCA accepts either an OFA hip evaluation or a PennHIP evaluation for breeding dogs, at 24 months or older, and it says the methods differ. They are not the same report. OFA gives a grade from excellent to severe. PennHIP gives a distraction index, which is a measurement of passive laxity, and Antech says that index is not a pass or fail.",
    },
    {
      question: "What does a distraction index under 0.30 mean?",
      answer:
        "Antech, which operates PennHIP, says hips with a distraction index under 0.30 are considered tight, and that a DI near 1 is extremely loose. The index is the distance the ball can be moved out of the socket, divided by the radius of the femoral head. It is not a percentage you add to an OFA grade.",
    },
    {
      question: "Does a CHIC number mean the hips passed?",
      answer:
        "No. OFA says a CHIC number means the dog completed every screening the parent club requires and the owner released the results to the public. The number does not mean the results were normal. You still have to read the hip grade, the elbow report, the eye form, and the heart form.",
    },
    {
      question: "Why can’t I find a PennHIP result in the OFA database?",
      answer:
        "GRCA’s code of ethics says PennHIP results are not published automatically. For dogs in the United States, the code asks breeders to record the report in an approved public database. If a seller quotes a distraction index you cannot look up, ask where it is posted. A number in an email is not a public clearance.",
    },
  ],
  sections: [
    {
      heading: "Two reports that both say “hips”",
      paragraphs: [
        "Puppy buyers are handed two kinds of hip paper and told they are equivalent because GRCA accepts both. Acceptance is not sameness. The Orthopedic Foundation for Animals grades a hip-extended radiograph. PennHIP, run by Antech, measures how far the ball of the hip can be pulled out of the socket and reports that distance as a distraction index. The Golden Retriever Club of America says both procedures are acceptable for the parents of a litter and that they differ. This page is about the difference, so you do not treat a 0.40 and a “good” as translations of each other.",
        "The longer guide to reading a clearance walks through the whole parental set: hips, elbows, eyes, and heart, and how to look a dog up. The hip-dysplasia article is about the disease itself, including what OFA says about lameness and weight. Use those when you need the wider picture. Use this page when the only question is what the hip method did.",
        "Ask which test was done, at what age, and whether the result is public. A hip conversation that names only the test, without the result and the dog’s age, is not finished.",
      ],
      links: [
        {
          href: "/knowledge/reading-a-health-clearance",
          label: "Reading a health clearance",
        },
        {
          href: "/library/hip-dysplasia",
          label: "Hip dysplasia in Golden Retrievers",
        },
      ],
    },
    {
      heading: "What OFA is grading",
      paragraphs: [
        "OFA’s hip-extended view is the radiograph used by registries around the world: the dog on its back, hind legs extended and parallel, stifles rotated inward, pelvis symmetric. Chemical restraint to the point of relaxation is recommended. Final grades require the dog to be 24 months old. The seven categories are excellent, good, and fair, which are normal and receive a number; borderline; and mild, moderate, and severe dysplasia. Excellent means a deep-seated ball in a well-formed socket. Severe means the ball is partly or completely out, with marked arthritic change. OFA is explicit that the film does not predict when, or whether, a dysplastic dog will limp, and that calories and exercise can affect severity.",
        "Preliminary films exist from 4 months to 23 months. They are not the final grade. A dysplastic result stays out of the public record unless the owner chooses the open database. That is why “we did OFA” is not the same sentence as “here is the public report.” GRCA wants the report where you can read it.",
      ],
    },
    {
      heading: "What PennHIP is measuring",
      paragraphs: [
        "Antech describes PennHIP as three radiographs, not one. The distraction view measures passive laxity, how far the femoral head can be displaced while the dog is sedated or anesthetized so the muscles are slack. The compression view looks at how well the ball sits in the socket. The hip-extended view, the one Antech calls the view used by systems such as OFA, is read for osteoarthritis that is already visible. Antech’s explanation of why the views disagree is mechanical: extending the hips winds the joint capsule tight and can hide laxity. The distraction view is taken in a more neutral position. Antech says measurable distraction laxity is always greater than what the extended view shows, and that it can be up to eleven times greater depending on the breed.",
        "The distraction index is d divided by r. The distance between the center of the socket and the center of the femoral head, on the distraction view, is divided by the radius of the femoral head so that a large dog and a small dog can be compared. The result is a number from 0 toward 1 or beyond. Antech says a DI under 0.30 is tight, and a DI near 1 is extremely loose. A DI of 0.50 means the head is displaced by half its radius, which Antech describes as the head being 50 percent out of the joint. The index is not a pass/fail score. In the analysis Antech cites, of 142 dogs with a mean age of 20 months, only one hip with a DI under 0.30 showed osteoarthritis, and that hip’s DI was 0.29. The reverse was not true: not every hip looser than 0.30 already had osteoarthritis on that day. As the DI rose, osteoarthritis was more frequent. A loose hip is a risk statement. It is not a diagnosis that the dog is already lame.",
        "The dog must be deeply sedated or under anesthesia. Antech is plain that the index measures passive laxity, not the functional laxity of a hip bearing weight, which no current method measures. If a seller objects to anesthesia as a reason to skip screening, that is a conversation about risk and benefit with a veterinarian, not a reason to invent a palpation test that replaces the film.",
      ],
      links: [
        {
          href: "/knowledge/hip-and-elbow-clearances-at-24-months",
          label: "Hip and elbow clearances at 24 months",
        },
      ],
    },
    {
      heading: "What GRCA asks you to accept, and to look up",
      paragraphs: [
        "GRCA’s parent-screening page says final hip certification waits until 24 months, and that films should go to OFA or PennHIP. The code of ethics, for dogs living in the United States, asks for an OFA or PennHIP report at 24 months or older. Because PennHIP does not publish results on its own, the code says those results should be recorded in an approved online database. Elbows, on that code, are an OFA report at 24 months. PennHIP does not substitute for elbows. Eyes are an ophthalmologist’s exam. Hearts are a cardiologist’s exam after 12 months. A distraction index, however reassuring, is one line.",
        "OFA’s CHIC program is the wallet card people wave. A CHIC number means the dog completed the parent club’s required screenings and the owner released every result to the public. OFA says the number does not imply normal results. It implies the tests were done and you are allowed to read them. Requirements can change later; old numbers are not revoked, because they meant “complete at that time.” Permanent identification, a microchip or a tattoo, is required. If you are handed a CHIC number, open the record. Read the hip method, the grade or the index, the age, and whether anything is abnormal. The puppy-guide chapter on clearances is the same lesson in the order a buyer meets it.",
      ],
      links: [
        { href: "/library/what-chic-means", label: "What a CHIC number does not mean" },
        { href: "/library/ofa-lookup", label: "How to look up a dog on OFA" },
        { href: "/library/cardiac-clearances", label: "Cardiac clearances" },
        {
          href: "/puppies/reading-health-clearances",
          label: "Reading health clearances",
        },
        {
          href: "/library/elbow-dysplasia",
          label: "Elbow dysplasia in Golden Retrievers",
        },
      ],
    },
    {
      heading: "How to use the report you actually have",
      paragraphs: [
        "If both parents have public OFA hips of excellent, good, or fair at 24 months or older, you have the information GRCA asked for on that line. Fair is still inside normal limits. It is not excellent. If you have a PennHIP index, ask a veterinarian who uses the method what that number means for a Golden, because Antech reports breed context with the result and this page will not invent a Golden average. If you have neither, you do not have a hip clearance, no matter how sound the dog looks trotting across a yard. OFA’s own warning is that some dogs with bad films run and some dogs with mild films are lame. Eyes deceive.",
        "For a pet who will never be bred, screening is a question for your veterinarian, not a membership requirement. Pain, stiffness, and weight are the daily issues, covered in the hip article and the lean-living guide. For a litter, the public report is the point. The choosing-a-breeder article is about asking for it without pretending a website can certify a kennel. Clearances lower specific risks. They do not touch cancer, and they do not make a pale coat meaningful. They are still the best paperwork the breed has.",
      ],
      links: [
        {
          href: "/library/choosing-a-breeder-or-rescue",
          label: "Choosing a Golden: responsible breeder or rescue",
        },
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
