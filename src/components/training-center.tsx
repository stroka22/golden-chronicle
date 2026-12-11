"use client";

import Link from "next/link";
import { useCallback, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AmazonDisclosure } from "@/components/amazon-shop";
import { LitePlayer } from "@/components/tools/lite-youtube";
import { buttonClass, kickerClass, quietButtonClass } from "@/components/ui";
import {
  TRACKER_DAYS,
  trackerPlan,
  trainingCenterStages,
  trainingDrills,
  type TrainingDrill,
  type TrainingStageId,
} from "@/content/training-center";
import { trainingVideos } from "@/content/training-videos";
import { amazonPicks } from "@/data/amazon-picks";
import { getLeoVideo } from "@/data/leo-videos";
import { AMAZON_ASSOCIATE_DISCLOSURE, AMAZON_AFFILIATE_REL, amazonProductUrl } from "@/lib/amazon";
import { createBrowserStore, useBrowserStore } from "@/lib/tools/browser-store";

type TrackerState = { focus: string; days: Record<string, boolean[]> };

const emptyTracker: TrackerState = { focus: trainingDrills[0].id, days: {} };

const trackerStore = createBrowserStore<TrackerState>("gc:training-tracker-v1", emptyTracker, (value) => {
  if (!value || typeof value !== "object") return null;
  const { focus, days } = value as Partial<TrackerState>;
  if (typeof focus !== "string" || !days || typeof days !== "object") return null;
  const clean: Record<string, boolean[]> = {};
  for (const drill of trainingDrills) {
    const row = (days as Record<string, unknown>)[drill.id];
    if (Array.isArray(row)) clean[drill.id] = Array.from({ length: TRACKER_DAYS }, (_, i) => row[i] === true);
  }
  return { focus: trainingDrills.some((d) => d.id === focus) ? focus : emptyTracker.focus, days: clean };
});

const chipBase =
  "inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";
const chipOn = "border-[var(--gc-accent)] bg-[var(--gc-accent)] text-[var(--gc-surface)]";
const chipOff = "border-[var(--gc-line)] bg-white/80 text-[var(--gc-accent)] hover:border-[var(--gc-gold)]";

function pickFor(asin: string) {
  const pick = amazonPicks.find((item) => item.asin === asin);
  if (!pick) throw new Error(`Drill Kit ASIN is not on the checked list: ${asin}`);
  return pick;
}

function Beat({ n, label, children }: { n: number; label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[var(--gc-brown-soft)] uppercase">
        <span
          aria-hidden="true"
          className="grid size-6 place-items-center rounded-full bg-[var(--gc-gold)] text-xs text-[var(--gc-brown-deep)]"
        >
          {n}
        </span>
        {label}
      </p>
      {children}
    </div>
  );
}

function DrillCard({
  drill,
  index,
  active,
  stage,
}: {
  drill: TrainingDrill;
  index: number;
  active: boolean;
  stage: TrainingStageId;
}) {
  const video = trainingVideos[drill.slug]?.top;
  if (!video) throw new Error(`No training video for ${drill.slug}`);
  const leo = getLeoVideo(drill.leo.id);
  const fitsStage = stage !== "all" && drill.startsAt.includes(stage);

  return (
    <article
      id={`drill-${drill.id}`}
      aria-labelledby={`drill-${drill.id}-title`}
      className={`scroll-mt-28 rounded-3xl border bg-white/75 p-4 sm:p-6 ${
        active ? "border-[var(--gc-gold)] ring-2 ring-[var(--gc-gold)]" : "border-[var(--gc-line)]"
      }`}
    >
      <header className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div className="min-w-0">
          <p className={kickerClass}>Drill {index + 1} of 6</p>
          <h3 id={`drill-${drill.id}-title`} className="mt-1 text-2xl leading-tight text-[var(--gc-brown-deep)] sm:text-3xl">
            {drill.problem}
          </h3>
          <p className="mt-1 text-sm leading-6 text-[var(--gc-brown-soft)]">Goal: {drill.goal}</p>
        </div>
        {fitsStage ? (
          <span className="rounded-full border border-[var(--gc-gold)] bg-[#fbf3e1] px-3 py-1 text-xs font-semibold text-[var(--gc-brown-deep)]">
            Good place to start at this age
          </span>
        ) : null}
      </header>

      <div className="mt-5 grid gap-6 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8">
        <Beat n={1} label="The problem">
          <div className="mx-auto mt-3 w-full max-w-[13rem] overflow-hidden rounded-2xl border border-[var(--gc-line)] md:mx-0">
            <LitePlayer video={leo} compact />
          </div>
          <p className="mt-3 text-sm leading-6 text-[var(--gc-brown-deep)]">
            <span className="font-semibold">Leo breaking the rule: </span>
            {drill.leo.caption}
          </p>
          <a
            href={leo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4"
          >
            Watch on YouTube
            <span className="sr-only"> (opens in a new tab): {leo.title}</span>
          </a>
        </Beat>

        <Beat n={2} label="The fix">
          <div className="relative mt-3 aspect-video w-full overflow-hidden rounded-2xl bg-[var(--gc-accent)]">
            <video
              className="absolute inset-0 h-full w-full object-contain"
              controls
              playsInline
              preload="none"
              poster={`/videos/training/posters/${video.id}.jpg`}
              aria-label={`Training video: ${video.title}`}
            >
              <source src={`/videos/training/${video.id}.mp4`} type="video/mp4" />
              Your browser can&rsquo;t play this video. The steps are written out below.
            </video>
          </div>
          <p className="mt-2 text-xs text-[var(--gc-brown-soft)]">
            {video.title} · {video.duration} · AI-generated demo with captions
          </p>
          <ol className="mt-3 grid gap-2">
            {drill.steps.map((step, i) => (
              <li key={step} className="flex gap-3 text-base leading-7 text-[var(--gc-brown-deep)]">
                <span aria-hidden="true" className="w-5 shrink-0 font-serif text-2xl leading-7 text-[var(--gc-gold)]">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <Link href={`/library/${drill.slug}`} className={`${quietButtonClass} mt-4 w-full no-underline sm:w-fit`}>
            Read the full guide
          </Link>
        </Beat>
      </div>

      <div className="mt-6 border-t border-[var(--gc-line)] pt-5">
        <Beat n={3} label="The Drill Kit">
          <ul className="mt-3 grid gap-3 md:grid-cols-3">
            {drill.kit.map((item) => {
              const pick = pickFor(item.asin);
              return (
                <li key={item.asin} className="flex flex-col rounded-2xl border border-[var(--gc-line)] bg-[var(--gc-surface)] p-4">
                  <p title={pick.name} className="font-serif text-lg leading-snug text-[var(--gc-brown-deep)]">
                    {pick.displayName}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[var(--gc-brown-soft)]">{item.why}</p>
                  {pick.safetyNote ? (
                    <p className="mt-2 text-xs leading-5 text-[var(--gc-brown-soft)]">Note: {pick.safetyNote}</p>
                  ) : null}
                  <div className="mt-auto pt-3">
                    <a
                      href={amazonProductUrl(item.asin)}
                      rel={AMAZON_AFFILIATE_REL}
                      target="_blank"
                      className={`${buttonClass} w-full no-underline`}
                    >
                      View on Amazon
                      <span className="sr-only">: {pick.displayName} (opens in a new tab)</span>
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-xs leading-5 text-[var(--gc-brown-soft)]">
            Affiliate links. {AMAZON_ASSOCIATE_DISCLOSURE}
          </p>
        </Beat>
      </div>
    </article>
  );
}

function Tracker() {
  const { value, setValue, ready } = useBrowserStore(trackerStore);
  const drill = trainingDrills.find((d) => d.id === value.focus) ?? trainingDrills[0];
  const checks = value.days[drill.id] ?? Array.from({ length: TRACKER_DAYS }, () => false);
  const done = checks.filter(Boolean).length;

  function toggle(day: number) {
    setValue((current) => {
      const row = [...(current.days[drill.id] ?? Array.from({ length: TRACKER_DAYS }, () => false))];
      row[day] = !row[day];
      return { ...current, days: { ...current.days, [drill.id]: row } };
    });
  }

  return (
    <section
      id="seven-day-fix"
      aria-labelledby="seven-day-fix-title"
      className="scroll-mt-28 rounded-3xl border-2 border-[rgba(217,164,65,0.4)] bg-white/80 p-4 sm:p-8 print:hidden"
    >
      <p className={kickerClass}>Free printable</p>
      <h2 id="seven-day-fix-title" className="mt-2 text-3xl text-[var(--gc-brown-deep)] sm:text-4xl">
        The 7-Day Fix
      </h2>
      <p className="mt-3 max-w-2xl leading-7 text-[var(--gc-brown-soft)]">
        Five minutes a day for one week. Pick one behavior, check off each day, and print the fridge sheet. Your
        progress is saved in this browser only.
      </p>

      <div role="group" aria-label="Choose your focus behavior" className="mt-5 flex flex-wrap gap-2">
        {trainingDrills.map((d) => (
          <button
            key={d.id}
            type="button"
            aria-pressed={d.id === drill.id}
            onClick={() => setValue((current) => ({ ...current, focus: d.id }))}
            className={`${chipBase} ${d.id === drill.id ? chipOn : chipOff}`}
          >
            {d.chip}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm font-semibold text-[var(--gc-brown-soft)]" aria-live="polite">
        {ready ? `${done} of ${TRACKER_DAYS} days done` : `0 of ${TRACKER_DAYS} days done`}
        {done === TRACKER_DAYS ? " 🎉 Seven for seven!" : ""}
      </p>
      <ol className="mt-3 grid gap-2">
        {trackerPlan.map((item, i) => {
          const id = `day-${item.day}`;
          const text = item.stepIndex === null ? "Try it in real life; keep rewards flowing." : drill.steps[item.stepIndex];
          return (
            <li key={id}>
              <label
                htmlFor={id}
                className={`flex min-h-14 cursor-pointer items-start gap-3 rounded-2xl border p-3 sm:p-4 ${
                  checks[i] ? "border-[var(--gc-gold)] bg-[#fbf3e1]" : "border-[var(--gc-line)] bg-[var(--gc-surface)]"
                }`}
              >
                <input
                  id={id}
                  type="checkbox"
                  checked={checks[i]}
                  onChange={() => toggle(i)}
                  className="mt-1 size-6 shrink-0 accent-[var(--gc-accent)]"
                />
                <span className="min-w-0">
                  <span className="block font-semibold text-[var(--gc-brown-deep)]">
                    Day {item.day} <span className="font-normal text-[var(--gc-brown-soft)]">· {item.label}</span>
                  </span>
                  <span className="mt-0.5 block text-sm leading-6 text-[var(--gc-brown-soft)]">{text}</span>
                </span>
              </label>
            </li>
          );
        })}
      </ol>

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={() => window.print()} className={buttonClass}>
          Print Fridge Sheet
        </button>
        <button
          type="button"
          onClick={() => setValue((current) => ({ ...current, days: { ...current.days, [drill.id]: [] } }))}
          className={quietButtonClass}
        >
          Reset this week
        </button>
      </div>
    </section>
  );
}

/** One page, black on white, shown only when printing. */
function FridgeSheet() {
  const { value } = useBrowserStore(trackerStore);
  const drill = trainingDrills.find((d) => d.id === value.focus) ?? trainingDrills[0];
  const checks = value.days[drill.id] ?? [];

  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  if (!isClient) return null;

  return createPortal(
    <div id="fridge-sheet" className="hidden print:block">
      <p style={{ letterSpacing: "0.25em", fontSize: "11px", textTransform: "uppercase" }}>
        Golden Chronicle · The 7-Day Fix
      </p>
      <h2 style={{ fontSize: "28px", margin: "4px 0 2px", fontFamily: "Georgia, serif" }}>{drill.problem}</h2>
      <p style={{ fontSize: "14px", margin: 0 }}>Goal: {drill.goal}. Five minutes a day. Tiny treats. End on a win.</p>
      <ol style={{ listStyle: "none", padding: 0, margin: "18px 0 0" }}>
        {trackerPlan.map((item, i) => (
          <li
            key={item.day}
            style={{
              display: "flex",
              gap: "14px",
              alignItems: "flex-start",
              padding: "10px 0",
              borderBottom: "1px solid #999",
              breakInside: "avoid",
            }}
          >
            <span
              style={{
                width: "26px",
                height: "26px",
                border: "2px solid #000",
                flexShrink: 0,
                textAlign: "center",
                lineHeight: "22px",
                fontSize: "20px",
              }}
            >
              {checks[i] ? "✓" : ""}
            </span>
            <span style={{ fontSize: "14px", lineHeight: 1.4 }}>
              <strong>
                Day {item.day} · {item.label}
              </strong>
              <br />
              {item.stepIndex === null ? "Try it in real life; keep rewards flowing." : drill.steps[item.stepIndex]}
            </span>
          </li>
        ))}
      </ol>
      <p style={{ fontSize: "12px", marginTop: "18px" }}>Notes: ______________________________________________</p>
      <p style={{ fontSize: "12px", marginTop: "14px" }}>_______________________________________________________</p>
      <p style={{ fontSize: "11px", marginTop: "22px" }}>
        Free guides and videos at goldenchronicle.com/training · Leo Says No on YouTube
      </p>
    </div>,
    document.body,
  );
}

const printCss = `@media print {
  @page { margin: 0.6in; }
  body > *:not(#fridge-sheet) { display: none !important; }
  body { background: #fff !important; }
  #fridge-sheet { display: block !important; width: 100%; color: #000; background: #fff; }
}`;

export function TrainingCenter() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [stage, setStage] = useState<TrainingStageId>("all");

  const goTo = useCallback((id: string) => {
    setActiveId(id);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => {
      const el = document.getElementById(`drill-${id}`);
      el?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      el?.querySelector<HTMLElement>("h3")?.setAttribute("tabindex", "-1");
      el?.querySelector<HTMLElement>("h3")?.focus({ preventScroll: true });
    });
  }, []);

  const stageInfo = trainingCenterStages.find((s) => s.id === stage) ?? trainingCenterStages[0];
  const recommended = trainingDrills.filter((d) => stage !== "all" && d.startsAt.includes(stage));

  return (
    <section aria-labelledby="training-center-title" className="mt-10">
      <style>{printCss}</style>
      <div className="print:hidden">
        <p className={kickerClass}>Training Center</p>
        <h2 id="training-center-title" className="mt-2 text-3xl leading-tight text-[var(--gc-brown-deep)] sm:text-5xl">
          Pick your challenge
        </h2>
        <div className="my-4 h-px w-16 bg-[var(--gc-gold)]" />
        <p className="max-w-2xl text-base leading-7 text-[var(--gc-brown-soft)] sm:text-lg sm:leading-8">
          What is your Golden doing right now? Tap it, and we jump to the drill: Leo breaking the rule, a short
          video fix, and the gear that helps.
        </p>

        <div className="mt-6 rounded-3xl border border-[var(--gc-line)] bg-white/70 p-4 sm:p-6">
          <p className="text-sm font-semibold text-[var(--gc-brown-deep)]">1. How old is your dog?</p>
          <div role="group" aria-label="Life stage" className="mt-2 flex flex-wrap gap-2">
            {trainingCenterStages.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={s.id === stage}
                onClick={() => setStage(s.id)}
                className={`${chipBase} ${s.id === stage ? chipOn : chipOff}`}
              >
                {s.label}
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]" aria-live="polite">
            {stageInfo.note}
            {recommended.length > 0 && recommended.length < trainingDrills.length
              ? ` Good first drills now (★): ${recommended.map((d) => d.chip.toLowerCase()).join(", ")}.`
              : ""}
          </p>

          <p className="mt-5 text-sm font-semibold text-[var(--gc-brown-deep)]">2. What is the problem?</p>
          <div role="group" aria-label="Challenge" className="mt-2 grid gap-2 sm:flex sm:flex-wrap">
            {trainingDrills.map((d) => (
              <button
                key={d.id}
                type="button"
                aria-pressed={d.id === activeId}
                aria-controls={`drill-${d.id}`}
                onClick={() => goTo(d.id)}
                className={`${chipBase} justify-between gap-2 ${d.id === activeId ? chipOn : chipOff}`}
              >
                {d.chip}
                {stage !== "all" && d.startsAt.includes(stage) ? (
                  <span aria-label="good first drill for this age" className="text-[var(--gc-gold)]">
                    ★
                  </span>
                ) : null}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <AmazonDisclosure />
        </div>

        <div className="mt-8 grid gap-6">
          {trainingDrills.map((drill, i) => (
            <DrillCard key={drill.id} drill={drill} index={i} active={drill.id === activeId} stage={stage} />
          ))}
        </div>

        <p className="mt-6 text-sm leading-6 text-[var(--gc-brown-soft)]">
          Training videos are AI-generated demonstrations of the steps in our guides. More Leo is at{" "}
          <Link
            href="/leo"
            className="font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4"
          >
            Leo’s Corner
          </Link>
          .
        </p>
      </div>

      <div className="mt-10">
        <Tracker />
        <FridgeSheet />
      </div>
    </section>
  );
}
