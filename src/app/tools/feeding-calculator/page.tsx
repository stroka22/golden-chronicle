import { FeedingCalculator } from "@/components/tools/feeding-calculator";
import { ToolPage, Sources, VetNote, panelClass } from "@/components/tools/tool-page";
import { aahaBoxPdf, aahaNutrition } from "@/data/tool-sources";
import { lifeStages, formatRange } from "@/lib/tools/calculations";
import { toolMetadata } from "@/lib/tools/metadata";

const description = "Explore a calorie starting point using AAHA’s published canine energy factors. Add your own food-label values for portion arithmetic, then check the plan with your vet.";
export const metadata = toolMetadata("Feeding & calorie calculator", description, "/tools/feeding-calculator");

export default function FeedingCalculatorPage() {
  return <ToolPage title="Feeding & calorie calculator" description={description} path="/tools/feeding-calculator">
    <VetNote />
    <FeedingCalculator />
    <section className={`${panelClass} space-y-4`}>
      <h2 className="text-3xl">How it is calculated</h2>
      <p className="leading-7">The 2021 AAHA Nutrition and Weight Management Guidelines, Box 1, use resting energy requirement (RER) and a life-stage multiplier. Pounds are converted to kilograms before calculating.</p>
      <p className="rounded-xl bg-[#f6e8c9] p-4 font-mono text-sm leading-8">RER = 70 × weight in kg<sup>0.75</sup><br />Daily kcal = RER × life-stage factor</p>
      <p className="leading-7">When AAHA gives a factor range, both ends are shown. These are general guidelines, not individual prescriptions. AAHA says adjustments should be made by monitoring body weight and body condition score with your veterinary team.</p>
      <div className="overflow-x-auto" role="region" aria-label="AAHA canine factors" tabIndex={0}>
        <table className="tool-table"><caption>Canine factors reproduced from AAHA Box 1 (2021)</caption>
          <thead><tr><th scope="col">Life stage</th><th scope="col">Multiply RER by</th></tr></thead>
          <tbody>{lifeStages.map((stage) => <tr key={stage.id}><th scope="row" className="font-normal">{stage.label}</th><td>{formatRange(stage.low, stage.high, 1)}</td></tr>)}</tbody>
        </table>
      </div>
      <h3 className="text-2xl">AAHA’s printed sanity check</h3>
      <p className="leading-7">For a 4.5 kg neutered dog, AAHA’s example gives RER ≈ 216 kcal/day and, at ×1.4, ≈ 302 kcal/day. Those are the source’s rounded example values. This calculator keeps intermediate precision: RER is 216.28 and the low-end estimate is 302.79, displayed as 302.8 kcal/day. The complete neutered-adult range is 302.8–346.0 kcal/day.</p>
      <h3 className="text-2xl">What this cannot decide</h3>
      <p className="leading-7">It does not choose an ideal weight, assess body condition, select an appropriate diet, or account for an individual medical condition. Gestation and lactation are omitted. Treats and extras belong in the conversation with your vet, not on top of a ration by assumption. Check with your vet before changing how you feed.</p>
    </section>
    <Sources sources={[aahaNutrition, aahaBoxPdf]} />
  </ToolPage>;
}
