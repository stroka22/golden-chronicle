import Link from "next/link";
import { LabelCheckApp } from "@/components/label-check/label-check-app";
import { LabelCheatSheetSignup } from "@/components/label-check/label-cheat-sheet-signup";
import { JsonLd, breadcrumbLd, webApplicationLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/metadata";

const title = "Golden Label Check";
const description =
  "Scan or paste a dog food or treat label for a Golden Retriever. See red flags, sensitivity matches, AAFCO wording, and questions to ask your vet.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/label-check",
});

export default function LabelCheckPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8 sm:py-12">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools" },
          { name: title, path: "/label-check" },
        ])}
      />
      <JsonLd data={webApplicationLd({ title, description, path: "/label-check", applicationCategory: "UtilitiesApplication" })} />
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-x-3 text-sm">
        <Link href="/" className="inline-flex min-h-11 items-center text-[#143047] underline decoration-[#9a6b22] underline-offset-4">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/tools" className="inline-flex min-h-11 items-center text-[#143047] underline decoration-[#9a6b22] underline-offset-4">
          Tools
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>
      <header className="mb-8 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.22em] text-[var(--gc-brown-soft)] uppercase">The Golden toolkit</p>
        <h1 className="mt-3 font-serif text-4xl text-[#143047] sm:text-5xl">{title}</h1>
        <p className="mt-4 text-lg leading-8 text-[var(--gc-brown-soft)]">{description}</p>
      </header>
      <LabelCheckApp />
      <LabelCheatSheetSignup />
    </div>
  );
}
