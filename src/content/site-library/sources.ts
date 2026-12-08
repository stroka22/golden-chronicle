import type { Source } from "@/content/types";

const akc = "American Kennel Club";
const grca = "Golden Retriever Club of America";
const ofa = "Orthopedic Foundation for Animals";
const morris = "Morris Animal Foundation";
const avma = "American Veterinary Medical Association";
const aaha = "American Animal Hospital Association";
const naic = "National Association of Insurance Commissioners";

export const librarySources = {
  akcBreed: {
    title: "Golden Retriever",
    publisher: akc,
    url: "https://www.akc.org/dog-breeds/golden-retriever/",
  },
  akcRightForYou: {
    title: "Is the Golden Retriever the Right Dog Breed for You?",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/dog-breeds/golden-retriever-right-for-you/",
  },
  akcGrooming: {
    title: "How to Groom a Golden Retriever",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/health/how-to-groom-golden-retriever/",
  },
  akcLargeBreed: {
    title: "How to Care for Your Large-Breed Dog",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/puppy-information/how-to-care-for-your-large-breed-dog/",
  },
  akcLargeBreedFood: {
    title: "Best Dog Food for Large Breeds: What to Know",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/nutrition/general-nutrition/food-for-large-breeds/",
  },
  akcCrate: {
    title: "How to Crate Train Your Dog",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/how-to-crate-train-dog/",
  },
  akcPuppyTimeline: {
    title: "How to Train a Golden Retriever Puppy: Growth and Training Timeline",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/golden-retriever-puppy-training-timeline/",
  },
  akcSwimming: {
    title: "Can All Dogs Swim? How to Teach a Dog to Swim",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/teaching-a-dog-to-swim-canine-swimming-lesson-101/",
  },
  grcaHealth: {
    title: "Health and Research",
    publisher: grca,
    url: "https://grca.org/about-the-breed/health-research/",
  },
  grcaParents: {
    title: "Health Screenings for the Parents of a Litter",
    publisher: grca,
    url: "https://grca.org/about-the-breed/health-research/health-screenings-for-the-parents-of-a-litter/",
  },
  grcaFindAGolden: {
    title: "Find a Golden",
    publisher: grca,
    url: "https://grca.org/find-a-golden/",
  },
  grcaCare: {
    title: "CARE: GRCA Committee to Assist Rescue Efforts",
    publisher: grca,
    url: "https://grca.org/find-a-golden/care-grca-committee-to-assist-rescue-efforts/",
  },
  ofa: {
    title: "Orthopedic Foundation for Animals",
    publisher: ofa,
    url: "https://ofa.org/",
  },
  ofaHip: {
    title: "Hip Dysplasia",
    publisher: ofa,
    url: "https://ofa.org/diseases/hip-dysplasia/",
  },
  ofaElbow: {
    title: "Elbow Dysplasia",
    publisher: ofa,
    url: "https://ofa.org/diseases/elbow-dysplasia/",
  },
  morrisStudy: {
    title: "Golden Retriever Lifetime Study",
    publisher: morris,
    url: "https://www.morrisanimalfoundation.org/golden-retriever-lifetime-study",
  },
  morrisFaq: {
    title: "Golden Retriever Lifetime Study: Frequently Asked Questions",
    publisher: morris,
    url: "https://www.morrisanimalfoundation.org/golden-retriever-lifetime-study-faqs",
  },
  aahaVaccines: {
    title: "2022 AAHA Canine Vaccination Guidelines",
    publisher: aaha,
    url: "https://www.aaha.org/resources/2022-aaha-canine-vaccination-guidelines/",
  },
  aahaCore: {
    title: "Recommendations for core and noncore canine vaccines",
    publisher: aaha,
    url: "https://www.aaha.org/resources/2022-aaha-canine-vaccination-guidelines/recommendations-for-core-and-noncore-canine-vaccines/",
  },
  avmaPetOwners: {
    title: "Pet owners",
    publisher: avma,
    url: "https://www.avma.org/resources-tools/pet-owners",
  },
  avmaFirstAid: {
    title: "Pet First Aid (client brochure, 2025)",
    publisher: avma,
    url: "https://ebusiness.avma.org/files/productdownloads/mcm-client-brochures-pet-first-aid-2025.pdf",
  },
  avmaDental: {
    title: "Pet Dental Care (client brochure)",
    publisher: avma,
    url: "https://ebusiness.avma.org/files/productdownloads/petdentalcare_brochure.pdf",
  },
  avmaEuthanasia: {
    title: "Euthanasia",
    publisher: avma,
    url: "https://www.avma.org/resources-tools/pet-owners/petcare/euthanasia",
  },
  naicPetInsurance: {
    title: "Pet Insurance",
    publisher: naic,
    url: "https://content.naic.org/insurance-topics/pet-insurance",
  },
  naicConsumer: {
    title: "Pet Insurance: It Could Save Your Pet's Life (and Could Save You Money)",
    publisher: naic,
    url: "https://content.naic.org/article/consumer-insight-pet-insurance-it-could-save-your-pets-life-could-save-you-money",
  },
  akcStandard: {
    title: "Official Standard for the Golden Retriever",
    publisher: akc,
    url: "https://images.akc.org/pdf/breeds/standards/GoldenRetriever.pdf",
  },
  akcLabradorStandard: {
    title: "Official Standard for the Labrador Retriever",
    publisher: akc,
    url: "https://images.akc.org/pdf/breeds/standards/LabradorRetriever.pdf",
  },
  akcLifespan: {
    title: "How Long Do Dogs Live?",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/health/how-long-do-dogs-live/",
  },
  akcEars: {
    title: "Dog Ear Infections: Symptoms, Causes, Treatment, and Prevention",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/health/dog-ear-infections/",
  },
  akcHypothyroid: {
    title: "Hypothyroidism in Dogs: Signs, Symptoms, Treatments",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/health/hypothyroidism-in-dogs/",
  },
  akcBloat: {
    title: "Bloat (or GDV) in Dogs: What Is it and How Is it Treated?",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/health/bloat-in-dogs/",
  },
  akcHypoallergenic: {
    title: "Do Hypoallergenic Dogs Exist?",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/dog-breeds/do-hypoallergenic-dog-exist/",
  },
  akcTravel: {
    title: "Dog Travel Tips",
    publisher: akc,
    url: "https://www.akc.org/public-education/resources/general-tips-information/travel/",
  },
  akcRetrievers: {
    title: "Retriever Field Trials",
    publisher: akc,
    url: "https://www.akc.org/sports/retrievers/field-trials/",
  },
  grcaCancer: {
    title: "Understanding Cancer in Golden Retrievers",
    publisher: grca,
    url: "https://grca.org/about-the-breed/health-research/understanding-cancer-in-golden-retrievers/",
  },
  grcaHemangiosarcoma: {
    title: "Ask The Health & Genetics Committee: Hemangiosarcoma FAQs",
    publisher: grca,
    url: "https://grca.org/wp-content/uploads/2015/08/hemangio.pdf",
  },
  grcaHsaModiano: {
    title: "Hemangiosarcoma, part 1 (Jaime F. Modiano, VMD, PhD, May 2019)",
    publisher: grca,
    url: "https://grca.org/wp-content/uploads/2019/12/HSA-Part-I-Word-and-Figure-Combined-Modiano-May-2019.pdf",
  },
  grcaCancerPdf: {
    title: "Understanding Cancer in Golden Retrievers (Rhonda Hovan)",
    publisher: grca,
    url: "https://grca.org/wp-content/uploads/2015/08/cancergoldens.pdf",
  },
  grcaSas: {
    title: "Subvalvular Aortic Stenosis",
    publisher: grca,
    url: "https://grca.org/wp-content/uploads/2015/08/Heart-SAS.pdf",
  },
  grcaThyroid: {
    title: "Hypothyroidism",
    publisher: grca,
    url: "https://grca.org/about-the-breed/health-research/hypothyroidism/",
  },
  grcaIchthyosis: {
    title: "A New Form of Ichthyosis in Golden Retrievers (GRCA Health & Genetics, 2021)",
    publisher: grca,
    url: "https://grca.org/wp-content/uploads/2021/06/HG-Ichty2-J-F21.pdf",
  },
  grcaDna: {
    title: "DNA Health Testing Summary Guidance",
    publisher: grca,
    url: "https://grca.org/wp-content/uploads/2022/08/HG-DNA-Testing-Summary.pdf",
  },
  grcaCoat: {
    title: "Coat Color in Review",
    publisher: grca,
    url: "https://grca.org/wp-content/uploads/2018/07/IN-REVIEW-Coat-Color-PDF.pdf",
  },
  grcaStandard: {
    title: "AKC Breed Standard",
    publisher: grca,
    url: "https://grca.org/events/conformation/akc-breed-standard/",
  },
  grcaEthics: {
    title: "GRCA Code of Ethics",
    publisher: grca,
    url: "https://grca.org/find-a-golden/more-topics-before-you-buy/grca-code-of-ethics/",
  },
  ofaChic: {
    title: "CHIC Program",
    publisher: ofa,
    url: "https://ofa.org/chic-programs/",
  },
  ofaCardiac: {
    title: "Cardiac Disease",
    publisher: ofa,
    url: "https://ofa.org/diseases/cardiac-disease/",
  },
  ofaThyroid: {
    title: "Thyroid",
    publisher: ofa,
    url: "https://ofa.org/diseases/thyroid/",
  },
  ofaFaqs: {
    title: "FAQs",
    publisher: ofa,
    url: "https://ofa.org/about/faqs/",
  },
  pennhipWhat: {
    title: "What is PennHIP?",
    publisher: "Antech Diagnostics",
    url: "https://www.antechdiagnostics.com/imaging-services/pennhip/what-is-pennhip/",
  },
  pennhipLaxity: {
    title: "Measuring Hip Joint Laxity",
    publisher: "Antech Diagnostics",
    url: "https://www.antechdiagnostics.com/imaging-services/pennhip/measuring-hip-joint-laxity/",
  },
  fdaDcm: {
    title: "FDA Investigation into Potential Link between Certain Diets and Canine Dilated Cardiomyopathy",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/animal-veterinary/outbreaks-and-advisories/fda-investigation-potential-link-between-certain-diets-and-canine-dilated-cardiomyopathy",
  },
  fdaDcmQa: {
    title: "Questions & Answers: FDA’s Work on Potential Causes of Non-Hereditary DCM in Dogs",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/animal-veterinary/animal-health-literacy/questions-answers-fdas-work-potential-causes-non-hereditary-dcm-dogs",
  },
  tuftsDcm: {
    title: "Update on Diet-Associated Dilated Cardiomyopathy: June 2026",
    publisher: "Cummings School of Veterinary Medicine at Tufts University",
    url: "https://sites.tufts.edu/petfoodology/2026/06/22/update-on-diet-associated-dilated-cardiomyopathy-june-2026/",
  },
  kcGolden: {
    title: "Retriever (Golden) breed standard",
    publisher: "The Kennel Club (United Kingdom)",
    url: "https://www.thekennelclub.org.uk/breed-standards/gundog/retriever-golden/",
  },
  grccCream: {
    title: "English Cream Golden Retrievers",
    publisher: "Golden Retriever Club of Canada",
    url: "https://grcc.net/english-cream-golden-retrievers/",
  },
  grccStandard: {
    title: "Breed Standard",
    publisher: "Golden Retriever Club of Canada",
    url: "https://grcc.net/standard/",
  },
  grccDoodle: {
    title: "Goldendoodles/Goldypoos",
    publisher: "Golden Retriever Club of Canada",
    url: "https://grcc.net/goldendoodles-goldypoos/",
  },
  cornellGdv: {
    title: "Gastric dilatation volvulus (GDV) or bloat",
    publisher: "Cornell University College of Veterinary Medicine",
    url: "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/gastric-dilatation-volvulus-gdv-or-bloat",
  },
  cdcTravel: {
    title: "Pet Travel Safety",
    publisher: "Centers for Disease Control and Prevention",
    url: "https://www.cdc.gov/healthy-pets/travel/index.html",
  },
  avmaTravel: {
    title: "Traveling with Your Pet (client brochure, 2023)",
    publisher: avma,
    url: "https://ebusiness.avma.org/files/productdownloads/mcm-client-brochures-travel-with-pet-2023.pdf",
  },
  jaciAllergen: {
    title: "Can f 1 levels in hair and homes of different dog breeds: Lack of evidence to describe any dog breed as hypoallergenic",
    publisher: "Journal of Allergy and Clinical Immunology",
    url: "https://www.jacionline.org/article/S0091-6749(12)00793-2/fulltext",
  },
  akcSeparationAnxiety: {
    title: "Separation Anxiety in Dogs",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/behavior/separation-anxiety-dogs/",
  },
  akcSeparationHealth: {
    title: "Separation Anxiety in Dogs: Signs, Causes, and Prevention",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/health/dog-separation-anxiety/",
  },
  grcaBreedStandard: {
    title: "AKC Breed Standard",
    publisher: grca,
    url: "https://grca.org/about-the-breed/akc-breed-standard/",
  },
  dacvbFind: {
    title: "Find a Diplomate",
    publisher: "American College of Veterinary Behaviorists",
    url: "https://www.dacvb.org/search/custom.asp?id=5985",
  },
  akcLooseLeashPuppy: {
    title: "How to Teach a Puppy to Walk on a Leash",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/teach-puppy-walk-leash/",
  },
  akcStopPulling: {
    title: "How to Stop Your Dog From Pulling on the Leash",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/expert-tips-dog-leash-issues/",
  },
  akcDogGreetings: {
    title: "Dog-to-Dog Greetings: Your Dog Doesn't Need To Say Hi",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/dog-to-dog-greetings/",
  },
  akcLeashAggression: {
    title: "Leash Aggression in Dogs: What to Know",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/leash-aggression/",
  },
  akcLeavingPuppyAlone: {
    title: "The Importance of Teaching Your Puppy How to Be Alone",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/leaving-puppy-alone/",
  },
  aahaSeniorCare: {
    title: "2023 AAHA Senior Care Guidelines for Dogs and Cats",
    publisher: aaha,
    url: "https://www.aaha.org/wp-content/uploads/globalassets/02-guidelines/2023-aaha-senior-care-guidelines-for-dogs-and-cats/resources/2023-aaha-senior-care-guidelines-for-dogs-and-cats.pdf",
  },
  akcCome: {
    title: "How to Teach Your Dog to Come When Called",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/virtual-home-manners-teaching-dog-come-called/",
  },
  akcJumping: {
    title: "How to Stop a Dog From Jumping on People During Greetings",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/stop-dog-jumping/",
  },
  akcPuppyBiting: {
    title: "How to Stop Puppy Biting and Train Bite Inhibition",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/stop-puppy-biting/",
  },
  avsabHumaneTraining: {
    title: "Position Statement on Humane Dog Training (2021)",
    publisher: "American Veterinary Society of Animal Behavior",
    url: "https://www.avsab.org/wp-content/uploads/2021/08/AVSAB-Humane-Dog-Training-Position-Statement-2021.pdf",
  },
  avsabFoodGuarding: {
    title: "Preventing Food Guarding",
    publisher: "American Veterinary Society of Animal Behavior",
    url: "https://avsab.org/preventing-food-guarding/",
  },
  merckBehavior: {
    title: "Behavior Problems of Dogs",
    publisher: "Merck Veterinary Manual",
    url: "https://www.merckvetmanual.com/behavior/behavior-of-dogs/behavior-problems-of-dogs",
  },
  aspcaFoodGuarding: {
    title: "Food Guarding",
    publisher: "ASPCA",
    url: "https://www.aspca.org/pet-care/dog-care/common-dog-behavior-issues/food-guarding",
  },
  aspcaOlderBehavior: {
    title: "Behavior Problems in Older Dogs",
    publisher: "ASPCA",
    url: "https://www.aspca.org/pet-care/dog-care/common-dog-behavior-issues/behavior-problems-older-dogs",
  },
  avmaDogBiteBrochure: {
    title: "Dog Bite Prevention (client brochure)",
    publisher: avma,
    url: "https://ebusiness.avma.org/files/productdownloads/mcm-client-brochures-21-dog-bite-prevention.pdf",
  },
  avmaDogBite2026: {
    title: "National Dog Bite Prevention Week: protecting children through education and supervision (April 9, 2026)",
    publisher: avma,
    url: "https://www.avma.org/news/press-releases/national-dog-bite-prevention-week-april-12-18-avma-emphasizes-protecting",
  },
  dacvbWhat: {
    title: "What is a veterinary behaviorist?",
    publisher: "American College of Veterinary Behaviorists",
    url: "https://www.dacvb.org/page/AnimalOwners/",
  },
  aahaBehavior: {
    title: "2015 AAHA Canine and Feline Behavior Management Guidelines",
    publisher: aaha,
    url: "https://www.aaha.org/wp-content/uploads/globalassets/02-guidelines/behavior-management/2015_aaha_canine_and_feline_behavior_management_guidelines_final.pdf",
  },
} as const satisfies Record<string, Source>;
