import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const harmfulAlgae: LibraryArticle = {
  slug: "harmful-algae",
  title: "Algae and lakes",
  description:
    "Why the CDC treats harmful algal blooms as an emergency for dogs, how Goldens get a second dose by licking their coat, and when to stay out of the water.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["swimming-safety", "summer-heat", "dock-diving", "exercise-needs"],
  sources: [s.cdcHab, s.cornellSummer, s.akcSwimming],
  faqs: [
    {
      question: "What is a harmful algal bloom?",
      answer:
        "The CDC describes it as algae or cyanobacteria, also called blue-green algae, growing quickly enough to harm people, animals, or the environment. Some blooms make toxins. They occur in fresh water, salt water, and brackish water, and they are more likely when water is warm, slow, and high in nutrients. They are not limited to one region.",
    },
    {
      question: "How do dogs get exposed?",
      answer:
        "The CDC lists drinking contaminated water, eating algae or contaminated fish, licking algae off their fur, skin contact, and breathing in spray. A Golden who swims and then grooms is using more than one of those routes. Rinse the coat with tap water, from a hose or a shower, if the dog has been in water you are unsure about. Do not let them lick dry on the drive home.",
    },
    {
      question: "Is there an antidote?",
      answer:
        "The CDC says no. Supportive veterinary care can save animals, and animals can become severely ill or die within minutes to days of swallowing toxins. Signs depend on the toxin and the dose. Gastrointestinal signs such as vomiting or foaming at the mouth are among the most frequently reported in dogs. Neurologic signs can include stumbling, tremors, and, with some toxins, trouble breathing. Go to a clinic. Do not wait to see which list you are on.",
    },
    {
      question: "Is green water always toxic, and clear water always safe?",
      answer:
        "No, and no. The CDC’s prevention line is to keep animals out of water that looks or smells bad, and away from algae or dead animals on the shore. Cornell’s canine health center is stricter about swimming: it describes dogs collapsing within minutes after neurotoxin exposure and says the safest habit is water that is clear, cool, and moving. If a health authority has posted a beach or a lake, obey the posting even if the water looks fine to you.",
    },
  ],
  sections: [
    {
      heading: "A retriever will drink the lake",
      paragraphs: [
        "Golden Retrievers get into water on purpose. That is the breed’s work and a lot of families’ summer. It is also why harmful algal blooms are a Golden problem and not only a livestock problem. The Centers for Disease Control and Prevention tells veterinarians that blooms of algae or cyanobacteria can be deadly to animals, including dogs. Exposure is drinking, eating algae or contaminated fish, licking it off the coat, skin or eye contact, and breathing spray. A dog who swims, shakes, and then cleans their chest has swallowed a second serving.",
        "Blooms are more likely in warm, slow, nutrient-rich water, and they occur across the country in fresh, salt, and brackish water. Summer is the season people notice them. It is not a guarantee that a cool morning is harmless. The swimming-safety article already says to believe a posted closure and to skip a pretty lake when you do not trust the water. This page is the reason that sentence exists.",
      ],
      links: [
        { href: "/library/swimming-safety", label: "Swimming safety for Golden Retrievers" },
        { href: "/library/summer-heat", label: "Summer heat and Golden Retrievers" },
      ],
    },
    {
      heading: "What illness can look like",
      paragraphs: [
        "The CDC says there is no known antidote, and that animals can be severely ill or dead within minutes to days after swallowing toxins. How sick a dog gets depends on the toxin, the amount, and how they were exposed. In dogs, the signs reported most often from cyanobacteria are gastrointestinal: vomiting, or foaming at the mouth. Other signs on the CDC’s list include drooling, diarrhea, lethargy, stumbling, jaundice, dark urine, and abdominal pain. Neurotoxins can add muscle twitches, behavior changes, violent tremors, and, for some toxins at high doses, trouble breathing that needs ventilation.",
        "You will not sort hepatotoxin from neurotoxin on the shore. If your dog was in suspicious water and then vomits, staggers, collapses, or seems suddenly wrong, go to a veterinary hospital. Tell them where you were. Rinse the coat with tap water so they are not still licking the bloom in the car. The CDC lists poison-control numbers for questions about exposure: the human line 1-800-222-1222, the ASPCA Animal Poison Control Center at 1-888-426-4435, and the Pet Poison Helpline at 1-855-764-7661, with a fee on the animal lines. A dog who is already collapsing does not stop at a phone tree. The hospital comes first.",
      ],
    },
    {
      heading: "Which water to skip",
      paragraphs: [
        "The CDC’s prevention list is concrete. Do not let animals drink, swim, or graze where water looks or smells bad. Do not let them eat algae mats or dead animals on the shore. If they do go in water that might be a bloom, rinse them immediately with tap water from a sink, shower, or hose, not with more lake water. Obey local postings. A sign on a beach is the health department doing the test you cannot do with your eyes.",
        "Cornell’s Riney Canine Health Center states a tighter swimming rule after describing dogs that come out of the water, collapse, convulse, and die within minutes of neurotoxin exposure. Its advice is not to let the dog drink or swim in anything but clear, cool, moving water. That is stricter than “it looks all right to me.” A Golden will choose the scummy edge because it is interesting. You choose the faucet. Dock diving does not escape the rule. NADD requires competition water to be clean and clear of algae, and a farm pond is not that pool. The dock-diving article is the organized version. A green pond behind a friend’s house is not a practice dock.",
      ],
      links: [
        { href: "/library/dock-diving", label: "Dock diving with a Golden Retriever" },
      ],
    },
    {
      heading: "The habit that prevents the emergency",
      paragraphs: [
        "Carry drinking water so the dog is not thirsty enough to drink the lake. Offer it before they wade. A vest and a long line, from the swimming article, let you end the swim when you see a slick on the surface you did not notice from the parking lot. If you are unsure, you do not get a vote from the dog. They will vote yes.",
        "After any questionable water, rinse, dry, and watch. Vomiting on the ride home is not “they swallowed a little pond.” It is the phone call. The AKC’s swimming guidance already treats vomiting after a retrieve as a reason to take water intoxication seriously. Algae is the other reason the same sign is urgent. Tell the clinic both possibilities if you do not know which water you were in. Next weekend, pick a place you would drink from yourself, or skip the swim and throw the bumper on grass.",
      ],
      links: [
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
      ],
    },
  ],
};
