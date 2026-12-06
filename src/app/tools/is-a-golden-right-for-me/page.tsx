import Link from "next/link";
import { LifestyleQuiz } from "@/components/tools/lifestyle-quiz";
import { ToolPage, Sources, panelClass, textLinkClass } from "@/components/tools/tool-page";
import { akcBreed, grcaStandard } from "@/data/tool-sources";
import { toolMetadata } from "@/lib/tools/metadata";

const description = "Think through daily care, training, coat care, money, and a long-term commitment. This ten-question quiz explains every point and turns uncertainties into practical planning topics.";
export const metadata = toolMetadata("Is a Golden right for me?", description, "/tools/is-a-golden-right-for-me");

export default function LifestyleFitPage() {
  return <ToolPage title="Is a Golden right for me?" description={description} path="/tools/is-a-golden-right-for-me">
    <section className={panelClass}>
      <h2 className="text-3xl">A planning conversation, not a verdict</h2>
      <p className="mt-4 leading-7">AKC describes the Golden Retriever as active and trainable, and its breed page discusses exercise, grooming, and family life. The GRCA breed standard describes a dense, water-repellent coat with a good undercoat. AKC lists life expectancy as 10–12 years. These are reasons to plan for daily activity, coat care, and an ongoing commitment, not promises about an individual dog.</p>
      <p className="mt-3 leading-7">This is our editorial planning rubric, not a scientifically validated compatibility test or an adoption decision. You do not need a large yard, previous dog ownership, or a household with children to earn planning points. What matters in this quiz is having a workable plan and support.</p>
      <Link href="/tools/first-year-cost-planner" className={textLinkClass}>Need to work on the budget? Open the first-year cost planner.</Link>
    </section>
    <LifestyleQuiz />
    <section className={panelClass} id="how-we-score">
      <h2 className="text-3xl">How we score</h2>
      <p className="mt-4 leading-7">Every question has equal weight. The points are shown with each answer and in our question data: 0 means unresolved right now, 1 means partly planned, and 2 means a workable plan is described. Ten questions give a possible total of 20 points. No points are subtracted and the score is not a probability.</p>
      <ul className="mt-4 list-disc space-y-3 pl-5 leading-7">
        <li><strong>0–9: Build support before deciding.</strong> Identify helpers and practical options, then revisit the plan.</li>
        <li><strong>10–15: Some planning to do.</strong> Strengthen the areas your answers leave uncertain.</li>
        <li><strong>16–20: A workable starting plan.</strong> You describe useful supports, but a score cannot guarantee a good match.</li>
      </ul>
      <p className="mt-4 leading-7">The result names every area with fewer than 2 points and shows your answer question by question. These thresholds are our own plain-language organizing choices, not research-derived cutoffs. Meet individual dogs and speak honestly with a rescue or responsible breeder about your routine.</p>
    </section>
    <Sources sources={[akcBreed, grcaStandard]} />
  </ToolPage>;
}
