import Link from "next/link";
import { InsuranceDisclaimer, PlanComparison, QuoteSection, SourceIndex, TreatmentContext } from "@/components/tools/pet-insurance-details";
import { PetInsuranceCosts } from "@/components/tools/pet-insurance-costs";
import { ToolPage, textLinkClass } from "@/components/tools/tool-page";
import { formatIsoDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/metadata";
import { LAST_REVIEWED } from "@/data/pet-insurance";

const description =
  "Published research on Golden Retriever pet insurance costs and official plan terms, with sources and dates. Educational only. Not a quote or a policy recommendation.";

export const metadata = pageMetadata({
  title: "Golden Retriever pet insurance guide",
  description,
  path: "/tools/pet-insurance",
  modifiedTime: LAST_REVIEWED,
});

const jumps = [
  { href: "#published-costs", label: "Published costs" },
  { href: "#plan-features", label: "Plan terms" },
  { href: "#treatment-costs", label: "Treatment costs" },
  { href: "#get-a-quote", label: "Insurer quote pages" },
  { href: "#sources", label: "Sources" },
];

export default function PetInsuranceGuidePage() {
  return (
    <ToolPage
      eyebrow="Educational guide"
      title="Golden Retriever pet insurance guide"
      description={description}
      path="/tools/pet-insurance"
      schema={{ type: "article", modified: LAST_REVIEWED }}
    >
      <nav aria-label="On this page" className="flex flex-wrap gap-x-4 gap-y-1">
        {jumps.map((jump) => (
          <a key={jump.href} href={jump.href} className={textLinkClass}>{jump.label}</a>
        ))}
      </nav>

      <InsuranceDisclaimer />
      <p className="text-sm leading-6 text-[var(--gc-brown-soft)]">
        Last reviewed <time dateTime={LAST_REVIEWED}>{formatIsoDate(LAST_REVIEWED)}</time>.
        Figures are the ones published by the sources named beside them. This page does not produce a premium.
      </p>

      <section className="max-w-3xl space-y-4 text-base leading-7" aria-label="How to read this guide">
        <p>
          There is no official public table of Golden Retriever premiums by year of age. The cost section lines up the studies that do exist,
          including MoneyGeek’s modeled age bands, Forbes Advisor and NerdWallet samples, Pawlicy Advisor’s city ranges, and Insurify’s all-ages medians.
          NAPHIA’s $836 per year is the U.S. accident-and-illness average for insured dogs of every breed and age. It is on the page as a benchmark, not as a Golden price.
        </p>
        <p>
          The plan section uses official carrier pages only. Where that review did not confirm a menu, a Florida waiting period, or an enrollment age, the cell says so.
          The treatment section is context for bills Golden owners ask about, plus OFA hip and elbow statistics. The arithmetic at the end is an illustration of a deductible and a reimbursement percentage. It is not a quote and not a promise of payment.
        </p>
        <p>
          For how deductibles, waiting periods, and pre-existing conditions work in general, read{" "}
          <Link href="/library/pet-insurance-basics" className="text-[#143047] underline decoration-[#9a6b22] underline-offset-4">
            Pet insurance basics for Golden owners
          </Link>
          . Price, ZIP code, deductible, reimbursement, annual limit, and a dog’s medical history all change what an insurer will offer. Only the insurer can say what that offer is.
        </p>
      </section>

      <PetInsuranceCosts />
      <PlanComparison />
      <TreatmentContext />
      <QuoteSection />
      <SourceIndex />
    </ToolPage>
  );
}
