import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, ChronicleCta, EntryCards, PageIntro } from "@/components/article-parts";
import { guideCard } from "@/components/section-hub";
import { guidesIn } from "@/content/guides";
import { getStage, stagePath, stages } from "@/content/library";
import { pageMetadata } from "@/lib/metadata";

const stageGroup = {
  puppy: "puppy",
  adolescent: "adolescent",
  adult: "adult",
  senior: "senior",
  all: "lifespan",
} as const;

type StagePageProps = {
  params: Promise<{ stage: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return stages.map((stage) => ({ stage: stage.id }));
}

export async function generateMetadata({ params }: StagePageProps): Promise<Metadata> {
  const stage = getStage((await params).stage);
  if (!stage) return {};
  return pageMetadata({
    title: `${stage.title} · Life Stages`,
    description: stage.description,
    path: stagePath(stage.id),
  });
}

export default async function StagePage({ params }: StagePageProps) {
  const stage = getStage((await params).stage);
  if (!stage) notFound();
  const otherStages = stages.filter((other) => other.id !== stage.id);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <Breadcrumbs
        currentPath={stagePath(stage.id)}
        items={[{ label: "Life Stages", href: "/knowledge" }, { label: stage.label }]}
      />
      <div className="mt-6">
        <PageIntro kicker={`${stage.label} · ${stage.ages}`} title={stage.title}>
          <p>{stage.description}</p>
        </PageIntro>
      </div>

      <section aria-labelledby="stage-articles-heading" className="mt-10">
        <h2 id="stage-articles-heading" className="text-3xl">
          Guides for this stage
        </h2>
        <EntryCards items={guidesIn("life-stages", stageGroup[stage.id]).map(guideCard)} />
      </section>

      {stage.id === "puppy" ? (
        <p className="mt-8 max-w-2xl rounded-2xl border border-[var(--gc-line)] bg-white/70 p-6 leading-7 text-[var(--gc-brown-soft)]">
          Two puppy guides, not one.{" "}
          <Link href="/puppies" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
            Part 1
          </Link>{" "}
          is choosing a Golden and the first weeks.{" "}
          <Link href="/puppy-guide" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
            Part 2
          </Link>{" "}
          is the first year at home. Both stay at their own addresses.
        </p>
      ) : null}

      <nav aria-labelledby="other-stages-heading" className="mt-14">
        <h2 id="other-stages-heading" className="text-2xl">
          Other life stages
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {otherStages.map((other) => (
            <li key={other.id}>
              <Link
                href={stagePath(other.id)}
                className="block h-full rounded-2xl border border-[var(--gc-line)] bg-white/70 p-5 text-inherit no-underline hover:border-[var(--gc-gold)]"
              >
                <span className="block font-serif text-xl text-[var(--gc-accent)]">{other.title}</span>
                <span className="mt-1 block text-sm text-[var(--gc-brown-soft)]">
                  {other.label} · {other.ages}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <ChronicleCta>{stage.milestone}</ChronicleCta>
    </div>
  );
}
