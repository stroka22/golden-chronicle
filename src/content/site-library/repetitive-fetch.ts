import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const repetitiveFetch: LibraryArticle = {
  slug: "repetitive-fetch",
  title: "Fetch, shoulders, and repetition",
  description:
    "Why a Golden will chase a ball longer than the shoulder can afford, and the Cornell rules for throws that ask less of joints.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["exercise-needs", "dock-diving", "running", "swimming-safety"],
  sources: [s.cornellBall, s.vetEvidenceShoulder, s.akcPuppyExercise, s.akcLargeBreed],
  faqs: [
    {
      question: "Is fetch bad for Golden Retrievers?",
      answer:
        "A few throws on grass are ordinary play. The risk Cornell describes is the shape of the game: dead sprints, abrupt turns, and leaps to catch the toy, repeated until the dog is exhausted. Goldens will often keep going after a person would have stopped. End the session earlier than the dog votes to end it.",
    },
    {
      question: "Do balls cause shoulder injuries?",
      answer:
        "A retrospective study in Veterinary Evidence describes supraspinatus tendinopathy as a cause of forelimb lameness, especially in sporting and performance dogs. It does not give a Golden Retriever rate, and it does not prove that one tennis ball caused one dog’s limp. Repetitive loading is the pattern to respect. A limp is a veterinary visit, not a diagnosis you make from the article.",
    },
    {
      question: "Should the dog catch the ball in the air?",
      answer:
        "Cornell’s sports-medicine guidance says no. Leaps and twists can cause an acute injury or chronic damage from the same move done over and over. Throw so the toy has already landed, and let the dog run to it.",
    },
    {
      question: "What if my Golden limps after fetch?",
      answer:
        "Stop the game and call your veterinarian. Rest is part of many plans and the wrong plan for others. Do not start a pain medication from a human cabinet while you wait. Tell the clinic how long the sessions have been and what surface you throw on.",
    },
  ],
  sections: [
    {
      heading: "The dog will outlast your arm",
      paragraphs: [
        "Fetch is the game Golden Retrievers advertise. Cornell’s Riney Canine Health Center, passing on sports-medicine guidance from Dr. Chris Zink, starts from the stamina problem: many dogs will run until they drop, and your arm will quit before their legs do. Mental work wears a dog out more usefully than physical exhaustion. A Golden who is glassy-eyed and still chasing is not “in the zone.” They are past the point where coordination is reliable.",
        "That is why a weekend of two hundred throws is a different sport from five throws after a walk. The exercise article already says hard stops, twists, and repetitive jumping after a ball are a common way enthusiastic dogs get hurt. This page is the how of keeping the game.",
      ],
      links: [
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
      ],
    },
    {
      heading: "Six limits that change the throw",
      paragraphs: [
        "Cornell’s list is specific. Have the dog wait until the ball or toy has landed. Sprinting and then turning hard is how injuries happen. Throw into tall grass or brush sometimes, so the dog has to look and sniff instead of only chase. Do not let the dog leap up to catch the toy. Those leaps and twists are fun to watch and are also how both sudden injuries and slow, repeated damage show up. Keep the dog fit in other ways, including a healthy weight, because a heavier dog loads tendons harder. Choose a toy the dog can carry. A tennis ball that is too small can choke a large dog, and long sticks can injure a dog who trips while running with them. Stop before the dog is too tired.",
        "Zink’s tiredness cue, as Cornell reports it, is the tongue. If the tongue curls at the edges or is wider at the tip, the dog is working hard to pant and the muscles are nearing overload. That is the time to end it, not the time for “one more.” A flat bumper on grass is kinder than a ball bounced off a driveway. The dock-diving article is what happens when the same launch becomes a sport with a pool. The rule there is the same: the session ends while the dog is still choosing it.",
      ],
      links: [
        { href: "/library/dock-diving", label: "Dock diving with a Golden Retriever" },
      ],
    },
    {
      heading: "What repetition can do to a shoulder",
      paragraphs: [
        "A 2016 retrospective study in Veterinary Evidence reviewed 327 dogs diagnosed with supraspinatus tendinopathy, a disorder of the tendon over the shoulder blade, and described it as a cause of forelimb lameness especially in sporting and performance dogs. The study’s population was not a random sample of pet Goldens, and this page will not turn it into a breed percentage. The useful part is the category: repetitive athletic work and shoulder tendons are a known veterinary problem, not an internet theory.",
        "You cannot see a tendon fray from the yard. What you can see is a dog who shortens a step, hesitates to jump into the car, or is lame after the game and better by morning, until one morning they are not. Radiographs and a hands-on exam belong to the clinic. Stop the repetitive game while you wait. Puppies are a separate limit. The AKC tells owners not to jog large-breed puppies for mileage while growth plates are still soft, and the same caution applies to a puppy whose entire evening is ball after ball on concrete. Play on grass, in short bursts, and then a nap.",
      ],
      links: [
        { href: "/knowledge/exercise-while-growing", label: "Exercise while growing" },
        { href: "/library/running", label: "Running with a Golden Retriever" },
      ],
    },
    {
      heading: "A retrieve that is still a retrieve",
      paragraphs: [
        "The breed’s work is carrying something back, not detonating after a bounce. One marked throw, a delivery to your hand, and a release to go sniff is a full rep. Hide the toy and let the dog find it. Swim, if the dog already swims safely and the exit is easy, uses the same joy with less pounding, and the swimming article is the condition on that sentence. Training sits and a food scatter in the yard count as the day’s brain work when the shoulder, the heat, or the growth plates say no ball.",
        "If you live with a Golden who screams at the sight of a tennis ball, management is part of kindness. Put the ball away. Do not leave a pile where every trip to the kitchen becomes a demand. A dog who cannot settle until the ball appears has been paid, efficiently, for frenzy. You can keep the game and shrink it. Five thoughtful throws are still fetch.",
      ],
      links: [
        { href: "/library/swimming-safety", label: "Swimming safety for Golden Retrievers" },
        { href: "/library/best-toys-for-golden-retrievers", label: "Best toys for Golden Retrievers" },
      ],
    },
  ],
};
