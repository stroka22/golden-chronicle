import { CostPlanner } from "@/components/tools/cost-planner";
import { ToolPage, Sources, panelClass, textLinkClass } from "@/components/tools/tool-page";
import { akcBudget, aspcaCare } from "@/data/tool-sources";
import { toolMetadata } from "@/lib/tools/metadata";

const description = "Build a first-year Golden budget from prices you actually collect. Start with blank line items, add one-time or monthly costs, and see an entered total and monthly average.";
export const metadata = toolMetadata("First-year cost planner", description, "/tools/first-year-cost-planner");

export default function FirstYearCostPlannerPage() {
  return <ToolPage title="First-year cost planner" description={description} path="/tools/first-year-cost-planner">
    <CostPlanner />
    <section className={panelClass}>
      <h2 className="text-3xl">Where to find real numbers</h2>
      <p className="mt-4 leading-7">Costs vary by region, clinic, and the care you choose, as AKC’s planning article notes. This tool deliberately supplies no price estimates. Ask providers what a quote includes and whether it is one-time, recurring, or subject to renewal.</p>
      <ul className="mt-4 list-disc space-y-3 pl-5 leading-7">
        <li>Ask a local veterinary clinic for a written first-year care estimate, including what is not covered.</li>
        <li>Check your chosen food’s current local price and ask trainers, groomers, sitters, and insurers for quotes that match the services you need.</li>
        <li>Check your local licensing authority and microchip registry directly.</li>
        <li><a href={aspcaCare.url} className={textLinkClass}>ASPCA: General Dog Care</a><p>A checklist of care topics to help you spot missing budget categories.</p></li>
        <li><a href={akcBudget.url} className={textLinkClass}>AKC: Are You Financially Prepared for a Puppy?</a><p>A discussion of ownership expenses and why your own local quotes matter. Prices from that article are not imported here.</p></li>
      </ul>
      <h3 className="mt-6 text-2xl">Keep the plan useful</h3>
      <p className="mt-3 leading-7">Check for overlapping costs before totaling: a package may already include supplies or visits listed elsewhere. Use custom lines for an adoption fee, an emergency reserve, or anything else you want to set aside. Blank lines mean “not entered,” not “not needed.” Insurance coverage, unexpected care, and changing prices can make actual spending different from this plan.</p>
    </section>
    <Sources sources={[aspcaCare, akcBudget]} />
  </ToolPage>;
}
