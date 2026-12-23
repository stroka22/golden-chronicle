import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const fireworks: LibraryArticle = {
  slug: "fireworks",
  title: "Fireworks and the Fourth of July",
  description:
    "How to keep a Golden inside and identified when the noise starts, and how veterinary behaviorists say to practice the sound without making the fear worse.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["noise-fear", "separation-anxiety", "summer-heat", "training-basics"],
  sources: [s.ucdavisSummer, s.vcaNoise, s.merckBehavior, s.aahaBehavior],
  faqs: [
    {
      question: "Should I take my Golden to watch the fireworks?",
      answer:
        "No. UC Davis veterinary guidance says to keep pets indoors, close windows and curtains, and use music or white noise. Frightened animals try to escape and can be hit by a car or injured getting out. A picnic on a blanket at the show is how a scared dog learns that you will not let them leave.",
    },
    {
      question: "Is a crate the right place during the show?",
      answer:
        "Only if the dog already rests there calmly. VCA’s behavior veterinarians say a crate can be a haven for some dogs and a place others will injure themselves trying to escape. If you cannot watch, do not shut a panicking dog in. An interior room with the door secured, and you in it, is safer than a crate you hope will hold.",
    },
    {
      question: "Can I play firework sounds to get them used to it?",
      answer:
        "Only as a gradual plan, and not in the week of the holiday if the dog is already afraid. VCA describes desensitization and counterconditioning: the sound starts barely audible, the dog is settled and paid for calm, and the volume rises only while the dog stays relaxed. A full-volume recording is flooding. The AAHA behavior guidelines say flooding is never recommended.",
    },
    {
      question: "Should I medicate my dog for the Fourth?",
      answer:
        "That is a veterinarian’s decision, made ahead of time. UC Davis says some dogs do better with a medication or a wrap, and that a new drug should be tried before the event because dogs respond differently. This page does not name drugs or doses. Call the clinic weeks before the holiday, not at 6 p.m. on the day.",
    },
  ],
  sections: [
    {
      heading: "The night is a containment problem first",
      paragraphs: [
        "Fireworks are a predictable fright for a lot of dogs, and the Fourth of July is when American neighborhoods set them off for hours. UC Davis’s summer-hazards page describes the result: panic, attempts to escape a yard or a house, dogs lost or hit by cars. The prevention list is physical. Keep the dog indoors. Close windows and curtains. Turn on music or white noise. Make sure the ID tag and the microchip record are current before the weekend, not after the dog is gone. A collar that slips off a wet, thrashing dog is a bad plan. A microchip with your current phone number is the backup.",
        "Walk early, while it is still light and quiet, and then stay in. Do not leave a Golden in a yard “because they usually don’t mind.” Usually is not a lock. Secure gates, and do not open the front door onto a crowd. Guests who prop the door are how dogs leave. Tell them. The summer-heat article matters on the same weekend: a dog shut in a hot room or a car is not safer than a dog who is afraid. Indoors means a cool indoor room.",
      ],
      links: [
        { href: "/library/summer-heat", label: "Summer heat and Golden Retrievers" },
      ],
    },
    {
      heading: "Comfort, and the crate question",
      paragraphs: [
        "VCA’s article on storm and firework fear is written by veterinary behaviorists. They describe counterconditioning, which pairs the scary thing with something the dog likes, and desensitization, which raises the intensity only a little at a time. Before any of that, the dog needs a place they can settle: a mat, a bed, a room that is already quiet. A crate can be that place if the dog chooses it on ordinary nights. The same authors say many dogs panic in confinement during noise and can injure themselves. If your Golden digs at the door of a crate when a truck backfires, the crate is not the plan for the Fourth.",
        "Stay with the dog if you can. Punishment adds fear to fear. Talking in a grim, worried voice can too. Calm company, a long-lasting chew if the dog will take food, and a closed curtain are enough for a lot of dogs who are startled but not phobic. A dog who is drooling, panting, pacing, or trying to climb out of the room is past a chew. That is the dog whose veterinarian should have heard from you in June.",
      ],
    },
    {
      heading: "Practice on a quiet week, or do not practice",
      paragraphs: [
        "VCA says to start when real fireworks and storms are unlikely. An accidental full-volume exposure can wipe out progress. The session begins with the dog settled, then a recording so quiet the dog can still eat or rest. Volume goes up only across later sessions, and only while the dog stays relaxed. If the dog stops taking food, you are too loud. VCA also says a speaker in the living room cannot reproduce the whole event: pressure changes, flashes, and the smell of smoke are not on the recording. Some dogs who do well in practice are still afraid on the night. Those dogs are the medication conversation, not a failure of the recording.",
        "The American Animal Hospital Association’s behavior guidelines name the mistake to avoid. Flooding, which means exposing the animal to the scary thing at full intensity until they stop fighting, is never recommended. It can sensitize them and make the fear worse. Taking a Golden to the show “so they get used to it,” or turning the recording to maximum the first time, is that mistake. The puppy socialization guide’s quiet recorded thunder, paired with food, is the early version of the careful plan. It is not a cure you can finish on July 3.",
      ],
      links: [
        { href: "/knowledge/puppy-socialization", label: "Puppy socialization: the early window" },
        { href: "/library/training-basics", label: "Training basics for a Golden Retriever" },
      ],
    },
    {
      heading: "When noise and being alone are the same night",
      paragraphs: [
        "The Merck Veterinary Manual notes substantial overlap between noise phobia and separation distress, and it lists noise aversion among the things that can look like separation anxiety on a video. A dog who only falls apart when the booms start while you are gone needs both problems named. If you must leave, a person in the house is more useful than a hope. The separation-anxiety article is the longer distinction, including why you do not punish the destruction you find later.",
        "Medication, if your veterinarian recommends it, is planned. UC Davis asks owners to call early, because clinics are flooded with the same request in the last days, and to try a new drug before the event so you know how that dog responds. Do not share a pill from another pet or from your own prescription. After the holiday, if the dog is still not themselves, or if this was the first time you saw real panic, book the visit anyway. Next year’s plan is easier to write in August than it is to invent in a parking lot.",
      ],
      links: [
        { href: "/library/separation-anxiety", label: "Separation anxiety in Golden Retrievers" },
        { href: "/library/noise-fear", label: "Fear of thunderstorms and fireworks" },
      ],
    },
  ],
};
