import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const huntTests: LibraryArticle = {
  slug: "hunt-tests",
  title: "Hunt tests and field trials for Golden Retrievers",
  description:
    "How AKC retriever hunting tests differ from field trials, what Junior, Senior, and Master ask a dog to do, and what a pet Golden can take from the same work.",
  stage: "adult",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["field-and-show-golden-retrievers", "swimming-safety", "exercise-needs", "training-basics"],
  sources: [s.akcHuntRegs, s.akcHuntJoin, s.akcRetrievers, s.akcStandard],
  faqs: [
    {
      question: "How is a hunt test different from a field trial?",
      answer:
        "An AKC retriever hunting test awards a qualifying score when the judges agree the dog met the standard for that level. The title is built from those scores. A field trial places dogs against one another on marked and blind retrieves. The field-and-show article is the shorter version of that split. Neither event is a second breed.",
    },
    {
      question: "How old does a Golden have to be?",
      answer:
        "AKC hunting tests are open to eligible dogs six months of age or older on the first day of the event, if the dog is individually registered with the AKC or with a registry whose pedigree the AKC accepts. Six months is the entry age. It is not a promise that this Golden is steady, birdy, or physically ready.",
    },
    {
      question: "What are the titles?",
      answer:
        "The regulations record a Junior Hunter after four qualifying scores at Junior, a Senior Hunter after five at Senior, or four if the dog already has a Junior Hunter title, and a Master Hunter after six at Master, or five if the dog is already a Senior Hunter. A dog does not have to earn the lower title before entering a higher test.",
    },
    {
      question: "Do hunt tests use live birds?",
      answer:
        "At Senior and Master, the regulations require at least one live flyer unless live ammunition is prohibited by law or by the land manager. Junior tests are built from marks the dog sees and then retrieves. If the use of birds is something you will not do, this is the moment to decide, not the morning of the test.",
    },
  ],
  sections: [
    {
      heading: "A test of the job the standard describes",
      paragraphs: [
        "The AKC breed standard calls the Golden Retriever primarily a hunting dog, to be shown in hard working condition. Retriever hunting tests are one way clubs score that job. The AKC’s public introduction says the tests are offered at three levels, Junior, Senior, and Master, and that a beginner should start at Junior. Eligible dogs are at least six months old. The regulations add that the tests must be open to all eligible breeds, which includes the Golden Retriever, and that a qualifying score is the judges’ agreement that the dog met the standard. It is not a placement against the other dogs in the field.",
        "Field trials are the competitive cousin. The AKC runs them as a sport of marked and blind retrieves in which dogs are placed. The field-and-show article already draws that line. This page is the hunting-test side: what the levels ask, how a title is earned, and which parts of the work matter even if you never send an entry.",
      ],
      links: [
        { href: "/library/field-and-show-golden-retrievers", label: "Field-bred and show-bred Goldens" },
      ],
    },
    {
      heading: "What Junior, Senior, and Master actually require",
      paragraphs: [
        "The regulations say retrievers should be tested on land and in water. At Junior, the minimum is four single marks, two on land and two on water, with no more than two marks thrown in a series. Distances at Junior and Senior should not normally exceed 100 yards. At Master they should not normally exceed 150 yards. Judges score natural abilities, including marking, style, and perseverance, and, to a greater degree at Senior and Master, trainability: steadiness, control, response, and delivery. A dog who marks the fall and finds the bird without being handled is scored higher than a dog who has to be talked all the way in.",
        "Junior dogs may be brought to the line on a leash and a flat buckle collar, and they are expected to be steady enough to be sent. A dog who is jumping and dragging even while leashed can lose trainability points. After the retrieve, the regulations say the dog should stand or sit close to the handler until released. That is the household “sit and deliver,” done at a distance, sometimes in cover, sometimes in water. Senior and Master add blinds, which are retrieves of a bird the dog did not see fall, and at least one live flyer unless the grounds forbid live ammunition.",
      ],
    },
    {
      heading: "How the letters get on the name",
      paragraphs: [
        "A Junior Hunter title, JH, takes four qualifying scores at Junior. A Senior Hunter, SH, takes five at Senior, or four if the dog already has the Junior title. A Master Hunter, MH, takes six at Master, or five if the dog is already a Senior Hunter. The regulations are explicit that a lower title is not required before a higher one. Once a higher title is recorded, it supersedes the lower hunting-test title. A further title, Master National Hunter, is a different event: the dog must pass the Master National Hunting Test three times.",
        "None of those numbers is a training timeline. Four qualifying days at Junior can sit on top of a year of marks in a field you do not own. A Golden who loves people will also have to ignore the gallery, the other dogs, and the handler’s nervous chatter. The recall article is the safety version of “go when I send you, and come back.” Hunt-test steadiness is the same idea with a bird in it.",
      ],
      links: [
        { href: "/library/recall", label: "Recall for a Golden who loves everyone" },
        { href: "/library/training-basics", label: "Training basics for a Golden Retriever" },
      ],
    },
    {
      heading: "What a pet household can steal, and what it should not",
      paragraphs: [
        "You can teach a marked retrieve in a yard without a duck. Throw one bumper, send the dog, and pay a delivery to hand. Add a second mark only when the first is boring. Add water only after the dog can enter and exit on purpose. The swimming article is the safety half: a vest in open water, a person watching, and no session that ends in exhaustion. Distances in the regulations are for judges designing a test, not a suggestion that your weekend walk should be a 100-yard sprint after a bird.",
        "Heat, cold water, and repetitive launching are the physical costs. A Golden who is lame the day after a training day needs a veterinarian, not another series “to work it out.” The exercise article is the limit on growing dogs and on heroic weekends. If you will not train with birds, say so before you join a group that uses them. The sport is honest about what it is. A pet retrieve with a canvas bumper is also honest, and for most families it is the whole job.",
      ],
      links: [
        { href: "/library/swimming-safety", label: "Swimming safety for Golden Retrievers" },
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
      ],
    },
  ],
};
