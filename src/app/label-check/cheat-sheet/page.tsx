import Image from "next/image";
import Link from "next/link";
import {
  CHEAT_SHEET_FOOTER,
  CHEAT_SHEET_PDF_FILENAME,
  CHEAT_SHEET_PDF_PATH,
  cheatSheetGreenFlags,
  cheatSheetRedFlags,
  cheatSheetSensitivities,
} from "@/lib/lead-magnet";
import { pageMetadata } from "@/lib/metadata";
import { PrintButton } from "./print-button";

export const metadata = {
  ...pageMetadata({
    title: "Food Label Red-Flag Cheat Sheet",
    description:
      "Printable one-page Golden Retriever food label cheat sheet: 5 label red flags, 4 green flags, and a quick sensitivity checklist.",
    path: "/label-check/cheat-sheet",
  }),
  robots: { index: false, follow: true },
};

export default function CheatSheetPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-8 sm:py-12 print:max-w-none print:p-0">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-x-3 text-sm print:hidden">
        <Link href="/label-check" className="inline-flex min-h-11 items-center text-[#143047] underline decoration-[#9a6b22] underline-offset-4">
          ← Back to Golden Label Check
        </Link>
      </nav>

      <article className="rounded-3xl border-2 border-[#D9A441] bg-[#F8F2E7] p-4 sm:p-8 print:rounded-none print:border-0 print:p-0">
        <header className="flex items-center gap-4 border-b-2 border-[#1F4A38] pb-4">
          <Image src="/golden-chronicle-seal.png" alt="Golden Chronicle seal" width={96} height={96} className="size-16 shrink-0 sm:size-24" />
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8E2C3F] uppercase">Free printable · Golden Label Check</p>
            <h1 className="mt-1 font-serif text-2xl leading-tight text-[#1F4A38] sm:text-4xl">
              Golden Retriever Food Label Red-Flag Cheat Sheet
            </h1>
          </div>
        </header>

        <div className="mt-5 grid gap-4 md:grid-cols-2 print:grid-cols-2">
          <section className="rounded-2xl border border-[#D9A441]/60 bg-[#FCF7EE] p-4">
            <h2 className="border-b border-[#D9A441]/50 pb-2 font-serif text-xl text-[#8E2C3F]">5 Label Red Flags to Spot Fast</h2>
            <ol className="mt-3 space-y-3">
              {cheatSheetRedFlags.map((item, i) => (
                <li key={item.title} className="flex gap-3">
                  <span aria-hidden="true" className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#8E2C3F] text-xs font-bold text-[#F8F2E7]">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-sans text-base font-bold text-[#3B2A1A]">{item.title}</h3>
                    <p className="mt-0.5 text-sm leading-6 text-[#4E3822]">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-2xl border border-[#D9A441]/60 bg-[#FCF7EE] p-4">
            <h2 className="border-b border-[#D9A441]/50 pb-2 font-serif text-xl text-[#1F4A38]">4 Green Flags for Goldens</h2>
            <ul className="mt-3 space-y-3">
              {cheatSheetGreenFlags.map((item) => (
                <li key={item.title} className="flex gap-3">
                  <span aria-hidden="true" className="mt-1 size-4 shrink-0 rounded-[3px] border-2 border-[#1F4A38] bg-white" />
                  <div>
                    <h3 className="font-sans text-base font-bold text-[#3B2A1A]">{item.title}</h3>
                    <p className="mt-0.5 text-sm leading-6 text-[#4E3822]">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-4 rounded-2xl border border-[#D9A441]/60 bg-[#FCF7EE] p-4">
          <h2 className="font-serif text-xl text-[#1F4A38]">Quick Sensitivity Checklist for Goldens</h2>
          <p className="mt-1 text-sm leading-6 text-[#6A4B2A]">
            Food sensitivities vary by dog. If your Golden has itchy skin, ear trouble, or an upset stomach, tick what your vet has asked you to watch, then scan the ingredient list for these words:
          </p>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2 print:grid-cols-2">
            {cheatSheetSensitivities.map((item) => (
              <li key={item.title} className="flex gap-3">
                <span aria-hidden="true" className="mt-1 size-4 shrink-0 rounded-[3px] border-2 border-[#8E2C3F] bg-white" />
                <div>
                  <h3 className="font-sans text-base font-bold text-[#3B2A1A]">{item.title}</h3>
                  <p className="text-sm leading-6 text-[#4E3822]">{item.words}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-4 rounded-2xl border-2 border-[#D9A441] bg-[#1F4A38] p-4 text-[#F8F2E7] sm:p-5">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#F0C977] uppercase">Scan any bag free</p>
          <h2 className="mt-1 font-serif text-2xl">Check a label in about 10 seconds</h2>
          <p className="mt-2 text-sm leading-6">
            Scan the barcode, snap the ingredient panel, or paste the label. Golden Label Check flags red flags, sensitivity matches, AAFCO wording, and FDA recalls.
          </p>
          <p className="mt-3">
            <Link href="/label-check" className="inline-flex min-h-11 items-center rounded-full bg-[#D9A441] px-4 text-sm font-bold text-[#2B1E12] no-underline">
              goldenchronicle.com/label-check
            </Link>
          </p>
        </section>

        <p className="mt-4 text-center text-xs text-[#6A4B2A]">{CHEAT_SHEET_FOOTER}</p>
      </article>

      <div className="mt-6 flex flex-col gap-2 sm:flex-row print:hidden">
        <a
          href={CHEAT_SHEET_PDF_PATH}
          download={CHEAT_SHEET_PDF_FILENAME}
          className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#1F4A38] px-5 text-sm font-semibold text-[#F8F2E7] no-underline hover:bg-[#18392B]"
        >
          Download the PDF
        </a>
        <PrintButton />
      </div>
    </div>
  );
}
