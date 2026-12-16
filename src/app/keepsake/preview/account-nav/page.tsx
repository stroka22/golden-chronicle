import { notFound } from "next/navigation";
import { ChronicleBackBar } from "@/components/chronicle-back-bar";

export const dynamic = "force-dynamic";

// Development only: the sticky back bar used inside the signed-in account, for screenshots.
export default async function AccountNavPreview({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const { page } = await searchParams;
  const home = page === "home";
  const title = page === "digital" ? "Digital Edition" : page === "home" ? "Leo" : "Keepsake book";
  return (
    <article className="mx-auto w-full min-w-0 max-w-3xl px-4 pb-10 sm:px-8">
      {home ? (
        <ChronicleBackBar href="/dashboard" label="Your Chronicles" />
      ) : (
        <ChronicleBackBar
          href="/dashboard"
          label="Leo's Chronicle"
          trail={[
            { href: "/dashboard", label: "Your Chronicles" },
            { href: "/dashboard/chronicles/sample", label: "Leo's Chronicle" },
          ]}
          current={title}
        />
      )}
      <p className="mt-6 text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">{home ? "Editing" : title}</p>
      <h1 className="mt-2 text-4xl">{home ? "Leo" : title === "Digital Edition" ? "Made from Leo's Chronicle" : "Leo"}</h1>
      <p className="mt-3 text-sm text-[var(--gc-brown-soft)]">Development preview of the account navigation. Sample content.</p>
      <div className="mt-6 grid gap-4">
        {Array.from({ length: 14 }, (_, i) => (
          <div key={i} className="h-28 rounded-2xl border border-[var(--gc-line)] bg-white/70" />
        ))}
      </div>
    </article>
  );
}
