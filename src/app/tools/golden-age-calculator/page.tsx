import { AgeCalculator } from "@/components/tools/age-calculator";
import { AgeChart } from "@/components/tools/age-chart";
import { ToolPage, Sources, panelClass } from "@/components/tools/tool-page";
import { agingPaper, agingNia, agingNature } from "@/data/tool-sources";
import { humanAge } from "@/lib/tools/calculations";
import { toolMetadata } from "@/lib/tools/metadata";

const description = "Compare your dog’s age with a published dog-to-human aging equation. Despite this tool’s Golden name, the research was not a Golden Retriever-specific study.";
export const metadata = toolMetadata("Golden age to human years", description, "/tools/golden-age-calculator");

export default function GoldenAgePage() {
  return <ToolPage title="Golden age to human years" description={description} path="/tools/golden-age-calculator">
    <aside className="rounded-xl border-l-4 border-[#9a6b22] bg-[#f6e8c9] p-5 leading-7">
      <strong>Important caveat:</strong> Wang and colleagues studied 104 dogs, predominantly Labrador retrievers, not a Golden-specific sample. The authors say the formula may differ by breed. It is an exploratory research comparison, not a universal biological-age test.
    </aside>
    <AgeCalculator />
    <section className={panelClass}>
      <h2 className="text-3xl">Why “multiply by seven” falls short</h2>
      <p className="mt-4 leading-7">The old ×7 rule is a rule of thumb, not a reliable conversion. Aging is nonlinear: the relationship in this study changed with life stage instead of adding the same number of human years for every dog year. The researchers compared DNA methylation patterns across species, not simply birthdays.</p>
      <p className="mt-4 rounded-xl bg-[#f6e8c9] p-4 font-mono text-sm leading-7">Human-equivalent years = 16 × ln(dog years) + 31</p>
      <p className="mt-3 text-sm leading-7">Here ln means the natural logarithm. The fitted study range was roughly 0.1–16 dog years. Near the youngest ages, the equation can even produce negative values, another reason not to interpret its output as a literal developmental age.</p>
      <AgeChart />
      <div className="mt-4 overflow-x-auto" role="region" tabIndex={0} aria-label="Computed age comparison table">
        <table className="tool-table"><caption>Computed chart examples, in years</caption>
          <thead><tr><th scope="col">Dog age</th><th scope="col">×7 rule</th><th scope="col">Published equation</th></tr></thead>
          <tbody>{[1, 2, 4, 8, 12, 16].map((age) => <tr key={age}><th scope="row">{age}</th><td>{age * 7}</td><td>{humanAge(age).toFixed(1)}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
    <section className={panelClass}>
      <h2 className="text-3xl">Landmarks reported by the sources</h2>
      <ul className="mt-4 list-disc space-y-3 pl-5 leading-7">
        <li>8 weeks in a dog ≈ 9 months in a human.</li>
        <li>12 years in a dog ≈ 70 human years.</li>
      </ul>
      <p className="mt-4 leading-7">These developmental comparisons appear in the paper’s summaries from Nature Reviews Genetics and NIH/NIA. They are reported landmarks, not exact outputs of the fitted equation, especially at the puppy end. For example, the equation itself gives about 70.8 at 12 years.</p>
      <p className="mt-3 leading-7">Use this page for perspective and curiosity. Ask your vet about age-appropriate care for your individual dog; do not use a human-equivalent number to make health decisions.</p>
    </section>
    <Sources sources={[agingPaper, agingNature, agingNia]} />
  </ToolPage>;
}
