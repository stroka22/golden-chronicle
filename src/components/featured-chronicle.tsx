import Image from "next/image";
import Link from "next/link";
import { quietButtonClass } from "@/components/ui";
import { getSession } from "@/lib/data";
import { getFeaturedChronicle } from "@/lib/featured";

export async function FeaturedChronicle() {
  const chronicle = await getFeaturedChronicle();
  const signedIn = Boolean((await getSession()).userId);

  return (
    <section
      aria-labelledby="featured-chronicle-heading"
      className="mt-8 rounded-2xl border border-[var(--gc-line)] bg-white/75 p-5 sm:p-7"
    >
      <h2 id="featured-chronicle-heading" className="font-serif text-3xl text-[var(--gc-accent)]">Chronicle of the Month</h2>
      {chronicle ? (
        <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center">
          {chronicle.portraitUrl ? (
            <Image
              src={chronicle.portraitUrl}
              alt={`Portrait of ${chronicle.name}`}
              width={128}
              height={128}
              unoptimized
              className="size-32 shrink-0 rounded-full border-2 border-[var(--gc-gold)] object-cover"
            />
          ) : null}
          <div className="min-w-0">
            <h3 className="break-words font-serif text-2xl">{chronicle.name}</h3>
            {chronicle.dedication ? (
              <p className="mt-2 break-words font-serif text-lg leading-8 text-[var(--gc-brown-soft)]">{chronicle.dedication}</p>
            ) : null}
            <Link href={`/registry/${chronicle.slug}`} className={`${quietButtonClass} mt-4`}>
              Read {chronicle.name}&apos;s Chronicle
            </Link>
          </div>
        </div>
      ) : (
        <>
          <p className="mt-4 max-w-2xl leading-7 text-[var(--gc-brown-soft)]">
            No Chronicle has been featured yet. Publish yours to the Registry — featured Chronicles are chosen by our editors.
          </p>
          <Link href={signedIn ? "/dashboard" : "/signup"} className={`${quietButtonClass} mt-4`}>
            {signedIn ? "Your Chronicles" : "Create your Chronicle"}
          </Link>
        </>
      )}
    </section>
  );
}
