import { notFound } from "next/navigation";
import { OwnerPublicBar } from "@/components/owner-public-bar";

export const dynamic = "force-dynamic";

// Development only: the owner-only bar on public Chronicle pages, shown with mocked owner state.
export default function OwnerBarPreview() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <>
      <OwnerPublicBar mockOwner={{ id: "sample", name: "Leo" }} />
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
        <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">The Golden Registry</p>
        <h1 className="mt-3 text-5xl">Leo</h1>
        <p className="mt-3 text-sm text-[var(--gc-brown-soft)]">Development preview of the owner bar. Sample content.</p>
        <div className="mt-6 grid gap-4">
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className="h-28 rounded-2xl border border-[var(--gc-line)] bg-white/70" />
          ))}
        </div>
      </article>
    </>
  );
}
