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
  akcDock: {
    title: "Diving Dogs",
    publisher: akc,
    url: "https://www.akc.org/sports/title-recognition-program/dock-diving/",
  },
  akcDock101: {
    title: "Diving Dogs 101: How to Compete in Dock Diving Step-By-Step",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/sports/diving-dogs-101/",
  },
  naddRules: {
    title: "2025 NADD Sanctioned Event Official Rules and Regulations (competitor edition, rev. 9 September 2024)",
    publisher: "North America Diving Dogs",
    url: "https://northamericadivingdogs.com/wp-content/uploads/2024/12/2025Rules.pdf",
  },
  akcHuntJoin: {
    title: "Retriever Hunting Tests: Join In The Fun",
    publisher: akc,
    url: "https://www.akc.org/sports/retrievers/hunting-tests/join/",
  },
  akcHuntRegs: {
    title: "Regulations and Guidelines for AKC Hunting Tests for Retrievers",
    publisher: akc,
    url: "https://images.akc.org/pdf/rulebooks/AKC1295_RHTRET_0518_WEB.pdf",
  },
  akcTherapyOrgs: {
    title: "AKC Recognized Therapy Dog Organizations",
    publisher: akc,
    url: "https://www.akc.org/sports/title-recognition-program/therapy-dog-program/therapy-dog-organizations/",
  },
  akcTherapyQualify: {
    title: "AKC Therapy Dog Title: How To Earn The Title",
    publisher: akc,
    url: "https://www.akc.org/sports/title-recognition-program/therapy-dog-program/earn-title-qualifications/",
  },
  petPartners: {
    title: "Therapy animal program requirements",
    publisher: "Pet Partners",
    url: "https://petpartners.org/volunteer/requirements/",
  },
  adaService: {
    title: "Frequently Asked Questions about Service Animals and the ADA",
    publisher: "U.S. Department of Justice, ADA.gov",
    url: "https://www.ada.gov/resources/service-animals-faqs/",
  },
  akcRunning: {
    title: "How to Train Your Dog to Run With You",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/health/running-safely-with-your-dog/",
  },
  akcPuppyExercise: {
    title: "How Much Exercise Does a Puppy Need?",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/health/puppies-mental-physical-exercise/",
  },
  akcPavement: {
    title: "How to Protect Dog Paws From Hot Pavement",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/health/dog-paws-hot-pavement/",
  },
  cornellBall: {
    title: "Playing ball safely",
    publisher: "Cornell University College of Veterinary Medicine",
    url: "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-information/playing-ball-safely",
  },
  vetEvidenceShoulder: {
    title: "Supraspinatus Tendinopathy in 327 Dogs: A Retrospective Study",
    publisher: "Veterinary Evidence",
    url: "https://veterinaryevidence.org/index.php/ve/article/view/32",
  },
  aspcaHeat: {
    title: "Hot Weather Safety Tips",
    publisher: "ASPCA",
    url: "https://www.aspca.org/pet-care/general-pet-care/hot-weather-safety-tips",
  },
  aspcaCold: {
    title: "Cold Weather Safety Tips",
    publisher: "ASPCA",
    url: "https://www.aspca.org/pet-care/general-pet-care/cold-weather-safety-tips",
  },
  aspcaDeicer: {
    title: "Is It Safe to Use De-Icers Around Your Dog?",
    publisher: "ASPCA",
    url: "https://www.aspca.org/news/it-safe-use-de-icers-around-your-dog",
  },
  aspcaFoods: {
    title: "People Foods to Avoid Feeding Your Pets",
    publisher: "ASPCA",
    url: "https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets",
  },
  avmaHousehold: {
    title: "Household Hazards (client brochure, 2022)",
    publisher: avma,
    url: "https://ebusiness.avma.org/files/productdownloads/mcm-client-brochures-household-hazards-2022.pdf",
  },
  cdcHab: {
    title: "Harmful Algal Bloom-Associated Illnesses: Information for Veterinarians",
    publisher: "Centers for Disease Control and Prevention",
    url: "https://www.cdc.gov/harmful-algal-blooms/hcp/veterinarians/index.html",
  },
  cornellSummer: {
    title: "Summer safety tips",
    publisher: "Cornell University College of Veterinary Medicine",
    url: "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/summer-safety-tips",
  },
  cdcTicks: {
    title: "Preventing Ticks on Pets",
    publisher: "Centers for Disease Control and Prevention",
    url: "https://www.cdc.gov/ticks/prevention/preventing-ticks-on-pets.html",
  },
  capcTicks: {
    title: "Ticks",
    publisher: "Companion Animal Parasite Council",
    url: "https://capcvet.org/guidelines/ticks",
  },
  capcFleas: {
    title: "Fleas",
    publisher: "Companion Animal Parasite Council",
    url: "https://capcvet.org/guidelines/fleas/",
  },
  vcaNoise: {
    title: "Treating Fear of Storms and Fireworks in Dogs",
    publisher: "VCA Animal Hospitals",
    url: "https://vcahospitals.com/know-your-pet/treating-fear-of-storms-and-fireworks-in-dogs",
  },
  ucdavisSummer: {
    title: "Summer Pet Hazards",
    publisher: "UC Davis School of Veterinary Medicine",
    url: "https://healthtopics.vetmed.ucdavis.edu/health-topics/summer-pet-hazards",
  },
  akcHumanFoods: {
    title: "Which Human Foods Can Dogs Eat and Which Are Dangerous?",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/nutrition/food-treats/human-foods-dogs-can-and-cant-eat/",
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
  avsabPuppySocialization: {
    title: "Position Statement on Puppy Socialization",
    publisher: "American Veterinary Society of Animal Behavior",
    url: "https://www.avsab.org/wp-content/uploads/2024/12/Puppy-Socialization-Position-Statement-FINAL.pdf",
  },
  aahaLifeStage: {
    title: "Canine Life Stage Definitions (2019 AAHA Canine Life Stage Guidelines)",
    publisher: aaha,
    url: "https://www.aaha.org/resources/life-stage-canine-2019/canine-life-stage-definitions/",
  },
  aahaSeniorDefined: {
    title: "Defining the Senior Patient",
    publisher: aaha,
    url: "https://www.aaha.org/resources/2023-aaha-senior-care-guidelines-for-dogs-and-cats/defining-the-senior-patient/",
  },
  aahaCcd: {
    title: "Managing Cognitive Dysfunction and Behavioral Anxiety",
    publisher: aaha,
    url: "https://www.aaha.org/resources/2023-aaha-senior-care-guidelines-for-dogs-and-cats/managing-cognitive-dysfunction-and-behavioral-anxiety/",
  },
  aahaCcdGuidelines2026: {
    title: "First ever guidelines published for diagnosis and monitoring of canine cognitive dysfunction",
    publisher: aaha,
    url: "https://www.aaha.org/trends-magazine/publications/first-ever-guidelines-published-for-diagnosis-and-monitoring-of-canine-cognitive-dysfunction/",
  },
  aahaHospice: {
    title: "Palliative Care or Hospice?",
    publisher: aaha,
    url: "https://www.aaha.org/resources/2023-aaha-senior-care-guidelines-for-dogs-and-cats/palliative-care-or-hospice/",
  },
  aahaPainOwners: {
    title: "Pain Management for Pets",
    publisher: aaha,
    url: "https://www.aaha.org/resources/pain-management-for-pets/",
  },
  aahaPainGuidelines: {
    title: "2022 AAHA Pain Management Guidelines for Dogs and Cats",
    publisher: aaha,
    url: "https://www.aaha.org/wp-content/uploads/globalassets/02-guidelines/2022-pain-management/resources/2022-aaha-pain-management-guidelines-for-dog-and-cats_updated_060622.pdf",
  },
  aahaEmergency: {
    title: "Help! Is This a Pet Emergency?",
    publisher: aaha,
    url: "https://www.aaha.org/resources/help-is-this-a-pet-emergency/",
  },
  avmaParvo: {
    title: "Canine Parvovirus (client brochure)",
    publisher: avma,
    url: "https://ebusiness.avma.org/files/productdownloads/MCM-ClientBrochures-20-CanineParvovirus.pdf",
  },
  cornellParvo: {
    title: "Parvovirus: Transmission to treatment",
    publisher: "Cornell University College of Veterinary Medicine",
    url: "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/parvovirus-transmission-treatment",
  },
  akcTeething: {
    title: "Puppy Teething and Nipping: What to Expect",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/puppy-information/puppy-teething-and-nipping/",
  },
  aahaPetProof: {
    title: "Essential Tips for Pet-Proofing Your Home",
    publisher: aaha,
    url: "https://www.aaha.org/resources/essential-tips-for-pet-proofing-your-home/",
  },
  aahaAccreditation: {
    title: "Why AAHA Accreditation Matters",
    publisher: aaha,
    url: "https://www.aaha.org/for-pet-parents/why-accreditation-matters/",
  },
  akcDoubleCoat: {
    title: "Double-Coated Dog Breeds: Care, Grooming, and Shedding",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/grooming/double-coated-dog-breeds/",
  },
  akcShave: {
    title: "Should You Shave Your Dog in the Summer?",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/health/is-it-ok-to-shave-your-dog/",
  },
  acvsBone: {
    title: "Bone Tumors in Cats and Dogs",
    publisher: "American College of Veterinary Surgeons",
    url: "https://www.acvs.org/small-animal/bone-tumors-in-cats-and-dogs/",
  },
  acvsMast: {
    title: "Mast Cell Tumors",
    publisher: "American College of Veterinary Surgeons",
    url: "https://www.acvs.org/small-animal/mast-cell-tumors/",
  },
  acvsCcl: {
    title: "Cranial Cruciate Ligament Disease",
    publisher: "American College of Veterinary Surgeons",
    url: "https://www.acvs.org/small-animal/cranial-cruciate-ligament-disease/",
  },
  ahsHeartworm: {
    title: "Heartworm Prevention for Dogs",
    publisher: "American Heartworm Society",
    url: "https://www.heartwormsociety.org/pet-owner-resources/heartworm-prevention-for-dogs",
  },
  akcHotSpots: {
    title: "Hot Spots on Dogs: Signs, Treatment, and Prevention",
    publisher: akc,
    url: "https://www.akc.org/content/health/articles/treating-and-preventing-hot-spots-on-dogs/",
  },
  akcEpilepsy: {
    title: "Epilepsy in Dogs: Causes, Diagnosis and Treatment",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/health/epilepsy-in-dogs/",
  },
  wsavaBcs: {
    title: "Body Condition Score chart for dogs",
    publisher: "World Small Animal Veterinary Association",
    url: "https://wsava.org/wp-content/uploads/2025/06/WSAVA_BCSCat_BCSDog_Nutrition_250612.pdf",
  },
  wsavaTreats: {
    title: "Feeding treats to your dog",
    publisher: "World Small Animal Veterinary Association",
    url: "https://wsava.org/wp-content/uploads/2024/06/Feeding-treats-to-your-dog-v2.pdf",
  },
  wsavaNutritionFaq: {
    title: "Frequently Asked Questions and Myths (nutrition toolkit)",
    publisher: "World Small Animal Veterinary Association",
    url: "https://wsava.org/wp-content/uploads/2020/01/Frequently-Asked-Questions-and-Myths.pdf",
  },
  avmaRaw: {
    title: "Raw diets for dogs and cats",
    publisher: avma,
    url: "https://www.avma.org/resources-tools/avma-policies/raw-or-undercooked-animal-source-protein-cat-and-dog-diets",
  },
  fdaRaw: {
    title: "Get the Facts! Raw Pet Food Diets Can Be Dangerous to You and Your Pet",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/animal-veterinary/animal-health-literacy/get-facts-raw-pet-food-diets-can-be-dangerous-you-and-your-pet",
  },
  akcDropIt: {
    title: "How to Teach Your Dog to Drop It",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/teaching-your-dog-to-drop-it/",
  },
  akcLeaveIt: {
    title: "How to Teach Your Dog the Leave It Command",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/learning-the-leave-it-command/",
  },
  akcAdolescent: {
    title: "Your Adolescent Puppy and Changes to Expect",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/health/adolescent-puppy-changes/",
  },
  akcTrainingLapse: {
    title: "When Training Falls Apart",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/when-dog-training-falls-apart/",
  },
  akcNewBaby: {
    title: "Expecting a New Human Addition: Prep Your Dog Before the Arrival",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/expecting-a-new-human/",
  },
  akcDogsAndBabies: {
    title: "How Can I Keep My Baby Safe Around the Dog?",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/ask-our-trainers-dogs-and-babies/",
  },
  vcaInfants: {
    title: "Children and Pets: Infants and Dogs",
    publisher: "VCA Animal Hospitals",
    url: "https://vcahospitals.com/know-your-pet/children-and-pets---infants-and-dogs",
  },
  cornellTeenage: {
    title: "The teenage years: puppy-proofing and training tips",
    publisher: "Cornell University College of Veterinary Medicine",
    url: "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/teenage-years-puppy-proofing-and-training-tips",
  },
  akcStealing: {
    title: "How to Prevent Your Dog From Stealing Things",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/does-your-dog-steal-things/",
  },
  ofaEye: {
    title: "Eye Certification",
    publisher: ofa,
    url: "https://ofa.org/diseases/eye-disease/",
  },
  ofaCaerIneligible: {
    title: "CAER Ineligible Codes",
    publisher: ofa,
    url: "https://ofa.org/diseases/eye-disease/caer-ineligible-codes/",
  },
  ofaBreederOption: {
    title: "Breeder Option Codes",
    publisher: ofa,
    url: "https://ofa.org/diseases/eye-disease/breeder-option-codes/",
  },
  grcaGrpu: {
    title: "Pigmentary Uveitis Alert for Breeders, Buyers, and Owners (2024)",
    publisher: grca,
    url: "https://grca.org/wp-content/uploads/2024/02/GRPU-Alert-for-Breeders-Buyers-Owners-2024.pdf",
  },
  merckLens: {
    title: "Disorders of the Lens in Dogs",
    publisher: "Merck Veterinary Manual",
    url: "https://www.merckvetmanual.com/dog-owners/eye-disorders-of-dogs/disorders-of-the-lens-in-dogs",
  },
  merckPyoderma: {
    title: "Pyoderma in Dogs and Cats",
    publisher: "Merck Veterinary Manual",
    url: "https://www.merckvetmanual.com/integumentary-system/pyoderma/pyoderma-in-dogs-and-cats",
  },
  merckSkinTumors: {
    title: "Tumors of the Skin in Dogs",
    publisher: "Merck Veterinary Manual",
    url: "https://www.merckvetmanual.com/dog-owners/skin-disorders-of-dogs/tumors-of-the-skin-in-dogs",
  },
  merckOuterEar: {
    title: "Disorders of the Outer Ear in Dogs",
    publisher: "Merck Veterinary Manual",
    url: "https://www.merckvetmanual.com/dog-owners/ear-disorders-of-dogs/disorders-of-the-outer-ear-in-dogs",
  },
  merckAnalSac: {
    title: "Anal Sac Disease in Dogs and Cats",
    publisher: "Merck Veterinary Manual",
    url: "https://www.merckvetmanual.com/digestive-system/diseases-of-the-rectum-and-anus/anal-sac-disease-in-dogs-and-cats",
  },
  merckUrine: {
    title: "Infectious Diseases of the Urinary System in Dogs",
    publisher: "Merck Veterinary Manual",
    url: "https://www.merckvetmanual.com/dog-owners/kidney-and-urinary-tract-disorders-of-dogs/infectious-diseases-of-the-urinary-system-in-dogs",
  },
  merckPancreatitis: {
    title: "Pancreatitis and Other Disorders of the Pancreas in Dogs",
    publisher: "Merck Veterinary Manual",
    url: "https://www.merckvetmanual.com/dog-owners/digestive-disorders-of-dogs/pancreatitis-and-other-disorders-of-the-pancreas-in-dogs",
  },
  avmaMicrochip: {
    title: "Microchips reunite pets with families",
    publisher: avma,
    url: "https://www.avma.org/resources-tools/pet-owners/petcare/microchips-reunite-pets-families",
  },
  ucdavisFoxtails: {
    title: "Foxtails and Dogs",
    publisher: "UC Davis School of Veterinary Medicine",
    url: "https://healthtopics.vetmed.ucdavis.edu/health-topics/foxtails",
  },
  akcCgcAbout: {
    title: "What is Canine Good Citizen?",
    publisher: akc,
    url: "https://www.akc.org/products-services/training-programs/canine-good-citizen/what-is-canine-good-citizen/",
  },
  akcCgcItems: {
    title: "Canine Good Citizen Test Items",
    publisher: akc,
    url: "https://www.akc.org/products-services/training-programs/canine-good-citizen/canine-good-citizen-test-items/",
  },
  merckCkd: {
    title: "Chronic Kidney Disease in Dogs",
    publisher: "Merck Veterinary Manual",
    url: "https://www.merckvetmanual.com/dog-owners/kidney-and-urinary-tract-disorders-of-dogs/chronic-kidney-disease-in-dogs",
  },
  akcObedience: {
    title: "AKC Obedience",
    publisher: akc,
    url: "https://www.akc.org/sports/obedience/",
  },
  akcRally: {
    title: "AKC Rally",
    publisher: akc,
    url: "https://www.akc.org/sports/rally/",
  },
  akcScentWork: {
    title: "AKC Scent Work",
    publisher: akc,
    url: "https://www.akc.org/sports/akc-scent-work/",
  },
  merckBleeding: {
    title: "Bleeding Disorders of Dogs",
    publisher: "Merck Veterinary Manual",
    url: "https://www.merckvetmanual.com/dog-owners/blood-disorders-of-dogs/bleeding-disorders-of-dogs",
  },
  acvsEctopic: {
    title: "Ectopic Ureter",
    publisher: "American College of Veterinary Surgeons",
    url: "https://www.acvs.org/small-animal/ectopic-ureter/",
  },
  vcaReverseSneeze: {
    title: "Reverse Sneeze in Dogs",
    publisher: "VCA Animal Hospitals",
    url: "https://vcahospitals.com/know-your-pet/reverse-sneeze-in-dogs",
  },
  akcSubmissive: {
    title: "Submissive Urination",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/submissive-urination/",
  },
  acvoCataractVsNs: {
    title: "Cataracts Versus Nuclear Sclerosis",
    publisher: "American College of Veterinary Ophthalmologists (ACVO)",
    url: "https://www.acvo.org/tips-treatments-tricks/cataracts-vs-nuclear-sclerosis",
  },
  vcaLenticularSclerosis: {
    title: "Lenticular Sclerosis in Dogs",
    publisher: "VCA Animal Hospitals",
    url: "https://vcahospitals.com/know-your-pet/lenticular-sclerosis-in-dogs",
  },
  grcaOriginYellow: {
    title: "Origin of the Yellow Retriever",
    publisher: "Golden Retriever Club of America",
    url: "https://grca.org/about-the-breed/breed-history/origin-of-the-yellow-retriever/",
  },
  grcaEarlyAncestors: {
    title: "Early Ancestors of the Golden Retriever",
    publisher: "Golden Retriever Club of America",
    url: "https://grca.org/about-the-breed/breed-history/early-ancestors-of-the-golden-retriever/",
  },
  grcaAbout: {
    title: "About GRCA",
    publisher: "Golden Retriever Club of America",
    url: "https://grca.org/about-grca/",
  },
  goldenRetrieverFoundation: {
    title: "The Golden Retriever Foundation",
    publisher: "Golden Retriever Foundation",
    url: "https://www.goldenretrieverfoundation.org/",
  },
  akcTracking: {
    title: "AKC Tracking",
    publisher: akc,
    url: "https://www.akc.org/sports/tracking/",
  },
  akcTrackingStart: {
    title: "Getting Started in AKC Tracking",
    publisher: akc,
    url: "https://www.akc.org/sports/tracking/getting-started/",
  },
  akcTrickDog: {
    title: "AKC Trick Dog",
    publisher: akc,
    url: "https://www.akc.org/sports/trick-dog/",
  },
  akcConformation: {
    title: "AKC Conformation",
    publisher: akc,
    url: "https://www.akc.org/sports/conformation/",
  },
  akcChessie: {
    title: "Chesapeake Bay Retriever",
    publisher: akc,
    url: "https://www.akc.org/dog-breeds/chesapeake-bay-retriever/",
  },
  akcPyrenees: {
    title: "Great Pyrenees",
    publisher: akc,
    url: "https://www.akc.org/dog-breeds/great-pyrenees/",
  },
  grccHome: {
    title: "Golden Retriever Club of Canada",
    publisher: "Golden Retriever Club of Canada",
    url: "https://www.grcc.net/",
  },
  akcGolden: {
    title: "Golden Retriever Dog Breed Information",
    publisher: akc,
    url: "https://www.akc.org/dog-breeds/golden-retriever/",
  },
  fordLibraryPets: {
    title: "Pets — Liberty",
    publisher: "Gerald R. Ford Presidential Library and Museum",
    url: "https://www.fordlibrarymuseum.gov/the-fords/pets",
  },
  merckLiver: {
    title: "Disorders of the Liver and Gallbladder in Dogs",
    publisher: "Merck Veterinary Manual",
    url: "https://www.merckvetmanual.com/dog-owners/digestive-disorders-of-dogs/disorders-of-the-liver-and-gallbladder-in-dogs",
  },
  cdcDogImport: {
    title: "Bringing a Dog into the United States",
    publisher: "Centers for Disease Control and Prevention",
    url: "https://www.cdc.gov/importation/dogs/index.html",
  },
  akcFlatCoat: {
    title: "Flat-Coated Retriever",
    publisher: akc,
    url: "https://www.akc.org/dog-breeds/flat-coated-retriever/",
  },
  akcToller: {
    title: "Nova Scotia Duck Tolling Retriever",
    publisher: akc,
    url: "https://www.akc.org/dog-breeds/nova-scotia-duck-tolling-retriever/",
  },
  akcBernese: {
    title: "Bernese Mountain Dog",
    publisher: akc,
    url: "https://www.akc.org/dog-breeds/bernese-mountain-dog/",
  },
  akcAussie: {
    title: "Australian Shepherd",
    publisher: akc,
    url: "https://www.akc.org/dog-breeds/australian-shepherd/",
  },
  merckPanosteitis: {
    title: "Developmental Osteopathies in Dogs and Cats",
    publisher: "Merck Veterinary Manual",
    url: "https://www.merckvetmanual.com/musculoskeletal-system/osteopathies-in-small-animals/developmental-osteopathies-in-dogs-and-cats",
  },
  akcLimited: {
    title: "Limited Registration",
    publisher: akc,
    url: "https://www.akc.org/register/information/limited-registration/",
  },
  readyPets: {
    title: "Pets and Animals",
    publisher: "Ready.gov",
    url: "https://www.ready.gov/pets",
  },
  merckAdrenal: {
    title: "Disorders of the Adrenal Glands in Dogs",
    publisher: "Merck Veterinary Manual",
    url: "https://www.merckvetmanual.com/dog-owners/hormonal-disorders-of-dogs/disorders-of-the-adrenal-glands-in-dogs",
  },
  akcToyShopping: {
    title: "A Guide to Toy Shopping for Your Pup",
    publisher: akc,
    url: "https://www.akc.org/canine-partners/a-guide-to-toy-shopping-for-your-pup/",
  },
  akcPuzzleToys: {
    title: "Brain Games for Dogs: When Can a Puzzle Be the Solution?",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/brain-games-dogs-can-puzzle-solution/",
  },
  akcShampoo: {
    title: "How to Choose the Best Dog Shampoo for Your Dog’s Coat and Skin",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/health/dog-shampoos/",
  },
  akcEarCleaning: {
    title: "How to Clean a Dog’s Ears",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/health/how-to-clean-dogs-ears/",
  },
  merckOtitis: {
    title: "Ear Infections and Otitis Externa in Dogs",
    publisher: "Merck Veterinary Manual",
    url: "https://www.merckvetmanual.com/dog-owners/ear-disorders-of-dogs/ear-infections-and-otitis-externa-in-dogs",
  },
  petmdPawLicking: {
    title: "Why Do Dogs Lick and Chew Their Paws?",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/general-health/why-do-dogs-lick-chew-paws",
  },
  merckItching: {
    title: "Itching (Pruritus) in Dogs",
    publisher: "Merck Veterinary Manual",
    url: "https://www.merckvetmanual.com/dog-owners/skin-disorders-of-dogs/itching-pruritus-in-dogs",
  },
  akcHairRemoval: {
    title: "How to Remove Dog Hair From Everything",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/home-living/how-to-remove-dog-hair/",
  },
  akcSeniorHome: {
    title: "How to Make Your Home More Accessible for Your Senior Dog",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/health/making-home-accessible-for-senior-dog/",
  },
  akcCoolingMats: {
    title: "Everything to Know About Cooling Mats for Dogs",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/health/cooling-mats-for-dogs/",
  },
  akcDogBoots: {
    title: "Best Dog Boots for Any Weather",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/lifestyle/dog-boots/",
  },
  akcPawBalm: {
    title: "How to Make Your Own Dog Paw Balm",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/lifestyle/how-to-make-your-own-paw-balm-for-winter/",
  },
  akcWaterFountain: {
    title: "Could Your Dog Benefit From Using a Pet Water Fountain?",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/lifestyle/dog-water-fountain/",
  },
  avmaSafeTransport: {
    title: "Safe Non-Commercial Transport of Pets in Motor Vehicles",
    publisher: avma,
    url: "https://www.avma.org/resources-tools/avma-policies/safe-transport-pets-motor-vehicles",
  },
  petmdGrass: {
    title: "Why Do Dogs Eat Grass?",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/behavior/why-do-dogs-eat-grass",
  },
  akcChewing: {
    title: "Why Does My Dog Chew My Furniture and Baseboards?",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/why-does-my-dog-chew-my-furniture-and-baseboards/",
  },
  aspcaChewing: {
    title: "Destructive Chewing",
    publisher: "ASPCA",
    url: "https://www.aspca.org/pet-care/dog-care/common-dog-behavior-issues/destructive-chewing",
  },
  vcaChewing: {
    title: "Dogs and Destructive Chewing",
    publisher: "VCA Animal Hospitals",
    url: "https://vcahospitals.com/know-your-pet/dogs-and-destructive-chewing",
  },
  akcBored: {
    title: "Bored Dogs: How to Recognize and Solve Doggy Boredom",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/bored-dogs-how-to-recognize-doggy-boredom-and-help/",
  },
  vcaPickyEaters: {
    title: "My Dog Won’t Eat: Feeding Picky Eaters",
    publisher: "VCA Animal Hospitals",
    url: "https://vcahospitals.com/know-your-pet/feeding-canine-picky-eaters",
  },
  akcCarRides: {
    title: "Preventing Motion Sickness and Anxiety in Dogs During Car Rides",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/home-living/ask-trainers-get-dog-ride-car/",
  },
  spruceStairs: {
    title: "What to Do When Your Dog Is Afraid of Stairs",
    publisher: "The Spruce Pets",
    url: "https://www.thesprucepets.com/dogs-and-fear-of-stairs-1117881",
  },
  petmdPanting: {
    title: "Why Do Dogs Pant? What To Know About Dogs and Panting",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/general-health/why-do-dogs-pant",
  },
  petmdHeavyBreathing: {
    title: "Dog Breathing Heavy? Why It Happens and When To Worry",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/symptoms/dog-breathing-heavy",
  },
  petmdBile: {
    title: "Why Is My Dog Throwing Up Yellow? Is It an Emergency?",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/general-health/dog-throwing-up-yellow-bile",
  },
  petmdVomiting: {
    title: "Dog Vomiting: Causes & When To See a Vet",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/symptoms/vomiting-in-dogs",
  },
  dogsterWhiteFoam: {
    title: "Why Is My Dog Throwing Up White Foam? Our Vet Discusses 7 Possible Reasons",
    publisher: "Dogster",
    url: "https://www.dogster.com/ask-the-vet/dog-throwing-up-white-foam/",
  },
  akcStairsRamps: {
    title: "Dog Stairs vs. Ramps: Choosing the Right Option for Your Dog",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/health/dog-stairs-and-ramps/",
  },
  vcaTrimNails: {
    title: "How to Trim a Dog's Nails",
    publisher: "VCA Animal Hospitals",
    url: "https://vcahospitals.com/know-your-pet/how-to-trim-a-dogs-nails",
  },
  akcGroomingFeet: {
    title: "Expert Tips on Grooming Feet, Eyes, and Ears",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/health/expert-tips-on-grooming-feet-eyes-and-ears/",
  },
  akcFoodRewards: {
    title: "Using Food Rewards in Dog Training",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/using-food-rewards/",
  },
  akcFreezeDriedTreats: {
    title: "Why Freeze-Dried Treats Are Great for Dog Training",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/freeze-dried-treats-dog-training/",
  },
  petmdConeAlternatives: {
    title: "Cone of Shame: What It Is and Cone Alternatives",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/general-health/cone-of-shame-what-it-is-and-cone-alternatives",
  },
  akcCone: {
    title: "How To Teach Your Dog to Wear a Cone Comfortably",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/health/teach-dog-to-wear-cone/",
  },
  vcaElizabethanCollar: {
    title: "Elizabethan Collars in Dogs",
    publisher: "VCA Animal Hospitals",
    url: "https://vcahospitals.com/know-your-pet/elizabethan-collars-in-dogs",
  },
  akcCollars: {
    title: "Finding and Choosing the Right Dog Collar for Your Dog",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/the-best-collars-and-leashes-for-puppies-and-dogs/",
  },
  akcHarnessVsCollar: {
    title: "Dog Harnesses and Dog Collars: Which Is Right For Your Dog?",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/dog-harness-vs-collar/",
  },
  vcaCollarHarness: {
    title: "Collar and Harness Options for Training Your Dog",
    publisher: "VCA Animal Hospitals",
    url: "https://vcahospitals.com/know-your-pet/collar-and-harness-options-for-training-your-dog",
  },
  akcRaincoats: {
    title: "Does Your Dog Need a Raincoat? When to Use Dog Raincoats",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/lifestyle/dog-raincoats/",
  },
  akcMuzzles: {
    title: "When, Why, and How to Correctly Use Dog Muzzles",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/dog-muzzles-about-when-why-and-how-to-use-one/",
  },
  vcaMuzzleTraining: {
    title: "Muzzle Training for Dogs",
    publisher: "VCA Animal Hospitals",
    url: "https://vcahospitals.com/know-your-pet/muzzle-training-for-dogs",
  },
  akcDogLicksMe: {
    title: "Why Does My Dog Lick Me? Why Do Dogs Lick People?",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/advice/why-is-my-dog-licking-me/",
  },
  petmdDogsLickYou: {
    title: "Why Do Dogs Lick You? Common Reasons Explained",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/behavior/why-do-dogs-lick-you",
  },
  vcaDogsLickHumans: {
    title: "Why do dogs lick humans?",
    publisher: "VCA Animal Hospitals",
    url: "https://vcahospitals.com/resources/behavior-dog/why-do-dogs-lick-humans",
  },
  petmdFollowsMe: {
    title: "Why Does My Dog Follow Me Everywhere?",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/behavior/4-reasons-your-dog-follows-you-everywhere",
  },
  petmdPawsOnPeople: {
    title: "Why Do Dogs Put Their Paws On People?",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/behavior/why-do-dogs-put-their-paws-on-people",
  },
  dogsterGroaning: {
    title: "Why Does My Dog Groan When Lying Down? 6 Vet-Reviewed Reasons",
    publisher: "Dogster",
    url: "https://www.dogster.com/dog-health-care/why-do-dogs-groan-when-they-lie-down/",
  },
  akcDogSounds: {
    title: "Deciphering What Different Dog Sounds Mean",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/advice/canine-communication-deciphering-different-dog-sounds/",
  },
  petmdHiccups: {
    title: "Dog Hiccups: What Are They and How Do Dogs Get Them?",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/general-health/dog-hiccups",
  },
  petmdPuppiesEatPoop: {
    title: "Why Do Puppies Eat Poop?",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/general-health/why-do-puppies-eat-poop",
  },
  petmdPica: {
    title: "Pica in Dogs",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/conditions/behavioral/pica-dogs",
  },
  petmdConstipation: {
    title: "Dog Constipation: Treatment and When To Call Your Vet",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/symptoms/dog-constipation",
  },
  dogsterDryHeaving: {
    title: "Why Is My Dog Dry Heaving? 5 Common Reasons & What to Do (Vet Answer)",
    publisher: "Dogster",
    url: "https://www.dogster.com/ask-the-vet/why-is-my-dog-dry-heaving/",
  },
  petmdRegurgitation: {
    title: "Dog Regurgitation: Why is My Dog Throwing Up Undigested Food?",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/symptoms/dog-regurgitation",
  },
  petmdLipLicking: {
    title: "Why Does My Dog Keep Licking His Lips?",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/behavior/why-does-my-dog-keep-licking-his-lips",
  },
  petmdDrooling: {
    title: "Excessive Drooling in Dogs",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/symptoms/excessive-drooling-in-dogs",
  },
  vcaDrooling: {
    title: "Dealing with Drooling",
    publisher: "VCA Animal Hospitals",
    url: "https://vcahospitals.com/know-your-pet/dealing-with-drooling",
  },
  petmdCoughingGagging: {
    title: "Why Is My Dog Coughing and Gagging?",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/symptoms/why-is-my-dog-coughing-and-gagging",
  },
  petmdLimping: {
    title: "Why Is My Dog Limping?",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/symptoms/why-is-my-dog-limping",
  },
  vcaBrushingTeeth: {
    title: "Brushing Teeth in Dogs",
    publisher: "VCA Animal Hospitals",
    url: "https://vcahospitals.com/know-your-pet/brushing-teeth-in-dogs",
  },
  petmdWontWalk: {
    title: "Why Your Dog Won’t Walk on the Leash, From Dog Training to Health Issues",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/training/why-your-dog-wont-walk-leash-dog-training-health-issues",
  },
  cornellCrates: {
    title: "Dog Crates: When to Use Them and How to Pick One",
    publisher: "Cornell University College of Veterinary Medicine, Riney Canine Health Center",
    url: "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/dog-crates-when-use-them-and-how-pick-one",
  },
  petmdHeadShaking: {
    title: "Dog Shaking Head? Here’s When To Worry",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/symptoms/dog-shaking-head",
  },
  akcBananas: {
    title: "Can Dogs Eat Bananas? Benefits, Risks, and Safe Serving Tips",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-bananas/",
  },
  petmdBananas: {
    title: "Can Dogs Eat Bananas? Benefits and Risks",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/nutrition/can-dogs-eat-bananas",
  },
  cornellZoomies: {
    title: "What Are Zoomies?",
    publisher: "Cornell University College of Veterinary Medicine, Riney Canine Health Center",
    url: "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-information/what-are-zoomies",
  },
  akcPuppyWildNight: {
    title: "Why Does My Puppy Go Wild at Night?",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/why-does-my-puppy-go-wild-at-night/",
  },
  petmdZoomies: {
    title: "Why Do Dogs Get the Zoomies?",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/behavior/why-do-dogs-get-the-zoomies",
  },
  petmdSnowNose: {
    title: "Snow Nose",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/general-health/snow-nose-dog",
  },
  akcWinterCoat: {
    title: "Does My Dog Need a Winter Coat? Finding the Right Jacket for Your Dog",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/lifestyle/dog-winter-coat/",
  },
  petmdHowling: {
    title: "Why Do Dogs Howl? 5 Reasons Your Dog Is Howling",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/behavior/why-do-dogs-howl",
  },
  petmdTailChasing: {
    title: "Why Do Dogs Chase Their Tail?",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/behavior/why-do-dogs-chase-their-tails",
  },
  petmdGrowling: {
    title: "What Dog Growling Means and What To Do",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/behavior/why-do-dogs-growl",
  },
  dogsterWaterFear: {
    title: "Why Is My Dog Scared of Water? 9 Vet-Reviewed Techniques to Help",
    publisher: "Dogster",
    url: "https://www.dogster.com/dog-training/why-is-my-dog-scared-of-water/",
  },
  petmdTrimNails: {
    title: "How To Trim Dog Nails",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/general-health/how-to-trim-dog-nails",
  },
  ucdavisHart2013: {
    title: "Neutering Dogs: Effects on Joint Disorders and Cancers in Golden Retrievers (Torres de la Riva, Hart et al., 2013)",
    publisher: "PLOS ONE",
    url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0055937",
  },
  ucdavisHart2014News: {
    title: "Neutering health effects more severe for golden retrievers than Labradors (2014)",
    publisher: "UC Davis",
    url: "https://www.ucdavis.edu/news/neutering-health-effects-more-severe-golden-retrievers-labradors",
  },
  hart2020Breeds: {
    title: "Assisting Decision-Making on Age of Neutering for 35 Breeds of Dogs: Associated Joint Disorders, Cancers, and Urinary Incontinence (Hart et al., 2020)",
    publisher: "Frontiers in Veterinary Science",
    url: "https://www.frontiersin.org/journals/veterinary-science/articles/10.3389/fvets.2020.00388/full",
  },
  tindleVoc2026: {
    title: "Genotoxic exposures to volatile organic compounds in golden retrievers with and without multicentric lymphoma (Tindle et al., 2026)",
    publisher: "Frontiers in Veterinary Science",
    url: "https://doi.org/10.3389/fvets.2026.1783854",
  },
  tindleDnaDamage2025: {
    title: "Whole Blood DNA Damage Precedes a Diagnosis of Canine Multicentric Lymphoma and Correlates With Environmental Chemical Exposures (Tindle et al., 2025)",
    publisher: "Veterinary and Comparative Oncology",
    url: "https://pubmed.ncbi.nlm.nih.gov/40784785/",
  },
  kaneene1999: {
    title: "Re-analysis of 2,4-D use and the occurrence of canine malignant lymphoma (Kaneene and Miller, 1999)",
    publisher: "Veterinary and Human Toxicology (PubMed)",
    url: "https://pubmed.ncbi.nlm.nih.gov/10349709/",
  },
  vcaScc: {
    title: "Squamous Cell Carcinomas in Dogs",
    publisher: "VCA Animal Hospitals",
    url: "https://vcahospitals.com/know-your-pet/squamous-skin-cell-carcinoma-in-dogs",
  },
  ettingerSeeSomething: {
    title: "See Something, Do Something: Why wait? Aspirate! (Sue Ettinger, DVM, DACVIM)",
    publisher: "dvm360",
    url: "https://www.dvm360.com/view/see-something-do-something-why-wait-aspirate",
  },
  aahaSeniorTests: {
    title: "Diagnostic Tests and Recommended Frequencies for Senior Dogs and Cats (2023 AAHA Senior Care Guidelines)",
    publisher: "American Animal Hospital Association",
    url: "https://www.aaha.org/resources/2023-aaha-senior-care-guidelines-for-dogs-and-cats/diagnostic-tests-and-recommended-frequencies-for-senior-dogs-and-cats/",
  },
  fdaXylitol: {
    title: "Paws Off Xylitol; It's Dangerous for Dogs",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/consumers/consumer-updates/paws-xylitol-its-dangerous-dogs",
  },
  aspcaXylitol: {
    title: "Updated Safety Warning on Xylitol: How to Protect Your Pets",
    publisher: "ASPCA",
    url: "https://www.aspca.org/news/updated-safety-warning-xylitol-how-protect-your-pets",
  },
  akcPeanutButter: {
    title: "Can Dogs Eat Peanut Butter?",
    publisher: "American Kennel Club",
    url: "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-peanut-butter/",
  },
  usdaPeanutButter: {
    title: "FoodData Central, SR Legacy: Peanut butter, smooth style, without salt (FDC ID 172470)",
    publisher: "U.S. Department of Agriculture",
    url: "https://fdc.nal.usda.gov/food-search/?query=172470&type=SR%20Legacy",
  },
  aahaEnergyBox: {
    title: "2021 AAHA Nutrition and Weight Management Guidelines: Box 1, Energy Requirement Calculations",
    publisher: "American Animal Hospital Association",
    url: "https://www.aaha.org/wp-content/uploads/globalassets/02-guidelines/2021-nutrition-and-weight-management/resourcepdfs/nutritiongl_box1.pdf",
  },
  wsavaDogTreats2025: {
    title: "Feeding treats to your dog (2025 guide)",
    publisher: "World Small Animal Veterinary Association",
    url: "https://wsava.org/wp-content/uploads/2025/11/WSAVA_GuidetoTreats_Dogs_251107.pdf",
  },
  kongStuffing: {
    title: "How to Stuff a KONG",
    publisher: "KONG Company",
    url: "https://www.kongcompany.com/how-to-stuff-a-kong/",
  },
  akcLickMats: {
    title: "Lick Mats for Dogs: Everything You Need to Know to Choose One",
    publisher: "American Kennel Club",
    url: "https://www.akc.org/expert-advice/nutrition/lick-mats-for-dogs/",
  },
  akcBloodStool: {
    title: "Blood in Dog Poop: Signs, Symptoms and Treatment",
    publisher: "American Kennel Club",
    url: "https://www.akc.org/expert-advice/health/blood-in-dog-poop/",
  },
  petmdBloodyDiarrhea: {
    title: "Bloody Diarrhea in Dogs",
    publisher: "PetMD",
    url: "https://www.petmd.com/dog/symptoms/bloody-diarrhea-in-dogs",
  },
  capcHookworms: {
    title: "Hookworms",
    publisher: "Companion Animal Parasite Council",
    url: "https://capcvet.org/guidelines/hookworms",
  },
} as const satisfies Record<string, Source>;
