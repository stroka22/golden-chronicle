import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const markerTraining: LibraryArticle = {
  slug: "marker-training",
  title: "Marker training and clickers",
  description:
    "A click or a word that marks the instant the dog got it right, then a reward. AVSAB’s reward-based training, without a gadget requirement.",
  stage: "all",
  topic: "Training",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["force-free-training", "training-basics", "settle-and-place", "recall"],
  sources: [s.avsabHumaneTraining, s.avsabPuppySocialization],
  faqs: [
    {
      question: "Do I need a clicker?",
      answer:
        "No. A marker is a sound or a short word that means “that moment was right,” followed by something the dog wants. A clicker is one marker. A quiet “yes” is another. The tool does not matter if the timing is honest and the reward arrives. AVSAB’s socialization statement names food, play, praise, and petting as the reinforcers.",
    },
    {
      question: "What is the marker for?",
      answer:
        "It pins the instant. A sit that is paid three seconds later may have paid the stand-up. Mark when the hips hit the floor, then pay. Keep the sessions short. Quit while the dog can still take food.",
    },
    {
      question: "Is this force-free?",
      answer:
        "It is reward-based, which is what AVSAB’s 2021 statement says to use for ordinary skills and for unwanted behavior. The force-free article is that statement. A marker does not require a correction. If the dog is wrong, you wait or you help. You do not add a yank because the clicker failed.",
    },
    {
      question: "He ignores the click. Now what?",
      answer:
        "The click has not been paired with a reward enough, or the reward is boring, or the dog is over threshold. Charge the marker in a quiet room: click, treat, click, treat, with no trick attached. Then ask for one simple thing. If the dog is frantic or afraid, stop. The nap article and the hire-a-trainer article are the two exits.",
    },
  ],
  sections: [
    {
      heading: "Mark the moment, then pay",
      paragraphs: [
        "Golden Retrievers offer a lot of behavior in one second. A marker is how you tell them which slice you liked. Click or say the word at the instant of the sit, the eye contact, the four feet on the floor. Then deliver food, play, or praise. AVSAB’s puppy statement lists those reinforcers for class and home training. The marker without the pay becomes noise.",
        "You can train without a clicker. You cannot train clearly if the reward lands on the wrong moment. That is the whole method. It is not a brand of clicker.",
      ],
      links: [
        { href: "/library/force-free-training", label: "Force-free training, what the words mean" },
        { href: "/library/training-basics", label: "Training basics" },
      ],
    },
    {
      heading: "One behavior, a quiet room, a short session",
      paragraphs: [
        "Start where the dog can think. Charge the marker. Then capture a sit you like, or lure it, and mark the finished position. Release before the dog invents the next trick. The settle article is the same timing on a mat: mark the down, pay, release. The recall article is the same timing at three steps before you try it at the park.",
        "A Golden will keep working if you keep clicking the excited version. Quit while it is still easy. An overtired dog does not get more precise. The mental-exercise article is why ten good minutes beat a frantic half hour.",
      ],
      links: [
        { href: "/library/settle-and-place", label: "Settle and place" },
        { href: "/library/recall", label: "Recall" },
        { href: "/library/mental-exercise", label: "Mental exercise" },
      ],
    },
    {
      heading: "What a marker does not fix",
      paragraphs: [
        "Fear, pain, and aggression are not a clicker problem. AVSAB says those plans include management and sometimes medication. The hire-a-trainer article is the referral. Do not click a dog through a growl.",
        "A marker also does not replace management. A gate still keeps a dog off the counter. You mark the behavior you want in the setups you can win. The jumping and barking articles are those setups. Bring the treats. Leave the prong in the drawer.",
      ],
      links: [
        { href: "/library/when-to-hire-a-trainer", label: "When to hire a trainer" },
        { href: "/library/jumping", label: "Jumping on people" },
      ],
    },
  ],
};
