"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { RescuePortrait } from "@/components/rescue-challenge/portraits";
import { TrustComfortMeters } from "@/components/rescue-challenge/meters";
import { WalkRound } from "@/components/rescue-challenge/walk-round";
import { buttonClass, inputClass, labelClass, quietButtonClass } from "@/components/ui";
import { getDay, storyFor } from "@/lib/rescue-challenge/days";
import { getGolden, rescueGoldens } from "@/lib/rescue-challenge/goldens";
import { rescueSpotlights, rescuesPath } from "@/lib/rescue-challenge/spotlights";
import {
  CHRONICLE_BUTTON,
  CHRONICLE_CTA,
  DISCLAIMER,
  GAME_TITLE,
  choose,
  continueAfterReaction,
  finishSummary,
  finishWalk,
  initialChallengeState,
  reactionCopy,
  skipWalk,
  startChallenge,
} from "@/lib/rescue-challenge/state";
import type { ChallengeState, GoldenId } from "@/lib/rescue-challenge/types";

const pine = "#1f3d2e";
const cranberry = "#8e2c3f";

export function RescueChallengeApp() {
  const [state, setState] = useState<ChallengeState>(initialChallengeState);
  const [picked, setPicked] = useState<GoldenId>("barnaby");
  const [draftName, setDraftName] = useState(getGolden("barnaby").defaultName);
  const [shareNote, setShareNote] = useState("");
  const topRef = useRef<HTMLDivElement>(null);
  const skipFirstScroll = useRef(true);

  const golden = state.goldenId ? getGolden(state.goldenId) : getGolden(picked);
  const day = state.phase === "pick" || state.phase === "finish" ? null : getDay(state.day);

  useEffect(() => {
    if (skipFirstScroll.current) {
      skipFirstScroll.current = false;
      return;
    }
    topRef.current?.scrollIntoView({ block: "start" });
  }, [state.phase, state.day]);

  function pickGolden(id: GoldenId) {
    setPicked(id);
    setDraftName(getGolden(id).defaultName);
  }

  function begin() {
    setShareNote("");
    setState(startChallenge(picked, draftName));
  }

  async function share() {
    const summary = finishSummary(state);
    try {
      if (navigator.share) {
        await navigator.share({ title: GAME_TITLE, text: summary.shareText });
        setShareNote("Shared.");
        return;
      }
    } catch {
      // Fall through to copy if the share sheet is dismissed or unavailable.
    }
    try {
      await navigator.clipboard.writeText(summary.shareText);
      setShareNote("Share text copied.");
    } catch {
      setShareNote(summary.shareText);
    }
  }

  return (
    <div ref={topRef} className="scroll-mt-20 space-y-5">
      {state.phase === "pick" ? (
        <header>
          <p className="text-xs font-semibold tracking-[0.22em] uppercase" style={{ color: pine }}>
            A Golden Chronicle story game
          </p>
          <h1 className="mt-2 font-serif text-4xl text-[#143047]">{GAME_TITLE}</h1>
          <p className="mt-3 text-base leading-7 text-[var(--gc-brown-soft)]">
            Choose a rescue Golden, live seven short days, and watch Trust and Comfort grow. Made for a phone first.
          </p>
        </header>
      ) : (
        <h1 className="sr-only">{GAME_TITLE}</h1>
      )}

      {state.phase === "pick" ? (
        <Picker picked={picked} draftName={draftName} onPick={pickGolden} onName={setDraftName} onBegin={begin} />
      ) : null}

      {state.phase !== "pick" && state.goldenId ? (
        <section className="rounded-2xl border border-[var(--gc-line)] bg-white/80 p-4">
          <div className="flex items-center gap-3">
            <RescuePortrait id={state.goldenId} name={state.name} className="h-16 w-16 shrink-0" />
            <div>
              <p className="font-serif text-2xl text-[#143047]">{state.name}</p>
              <p className="text-sm text-[var(--gc-brown-soft)]">
                {golden.ageLabel} · {state.phase === "finish" ? "Forever home" : `Day ${state.day} of 7`}
              </p>
            </div>
          </div>
          <div className="mt-4">
            <TrustComfortMeters trust={state.trust} comfort={state.comfort} />
          </div>
        </section>
      ) : null}

      {state.phase === "walk" && state.goldenId ? (
        <>
          <StoryCard dayTitle={day?.title ?? "First Walk"} kicker={day?.kicker ?? "Day 4"} story={storyFor(4, state.goldenId, state.name)} />
          <WalkRound goldenName={state.name} onFinished={(result) => setState((current) => (result.skipped ? skipWalk(current) : finishWalk(current, result)))} />
        </>
      ) : null}

      {state.phase === "story" && state.goldenId && day ? (
        <>
          <StoryCard dayTitle={day.title} kicker={day.kicker} story={storyFor(day.day, state.goldenId, state.name)} />
          <section aria-label="Choices" className="grid gap-3">
            {day.choices.map((choice) => (
              <button
                key={choice.id}
                type="button"
                className="min-h-14 rounded-2xl border border-[var(--gc-line)] bg-[#fcf7ee] px-4 py-3 text-left text-sm leading-6 font-semibold text-[#143047]"
                onClick={() => setState((current) => choose(current, choice.id))}
              >
                {choice.label}
              </button>
            ))}
          </section>
        </>
      ) : null}

      {state.phase === "react" ? <Reaction state={state} onContinue={() => setState((current) => continueAfterReaction(current))} /> : null}

      {state.phase === "finish" ? (
        <Finish
          state={state}
          shareNote={shareNote}
          onShare={share}
          onAgain={() => {
            setState(initialChallengeState());
            setShareNote("");
          }}
        />
      ) : null}

      <p className="text-xs leading-5 text-[var(--gc-brown-soft)]">{DISCLAIMER} This story game is not a substitute for a veterinarian, a trainer, or a rescue’s own advice.</p>
    </div>
  );
}

function Picker({
  picked,
  draftName,
  onPick,
  onName,
  onBegin,
}: {
  picked: GoldenId;
  draftName: string;
  onPick: (id: GoldenId) => void;
  onName: (value: string) => void;
  onBegin: () => void;
}) {
  return (
    <section aria-labelledby="pick-heading" className="space-y-4">
      <h2 id="pick-heading" className="font-serif text-2xl text-[#143047]">
        Pick your rescue Golden
      </h2>
      <div className="grid gap-3">
        {rescueGoldens.map((golden) => {
          const selected = golden.id === picked;
          return (
            <button
              key={golden.id}
              type="button"
              onClick={() => onPick(golden.id)}
              aria-pressed={selected}
              className={`flex gap-3 rounded-2xl border p-3 text-left ${selected ? "border-[#8e2c3f] bg-white" : "border-[var(--gc-line)] bg-white/70"}`}
            >
              <RescuePortrait id={golden.id} name={golden.defaultName} className="h-20 w-20 shrink-0" />
              <span>
                <span className="block font-serif text-2xl text-[#143047]">{golden.defaultName}</span>
                <span className="mt-1 block text-xs font-semibold tracking-wide uppercase" style={{ color: cranberry }}>
                  {golden.ageLabel}
                </span>
                <span className="mt-1 block text-sm leading-6 text-[var(--gc-brown-soft)]">{golden.headline}</span>
              </span>
            </button>
          );
        })}
      </div>
      <label className={labelClass}>
        Their name
        <input
          className={inputClass}
          value={draftName}
          maxLength={20}
          onChange={(event) => onName(event.target.value)}
          autoComplete="off"
        />
      </label>
      <p className="text-sm text-[var(--gc-brown-soft)]">Keep the rescue name, or type the name you will actually call.</p>
      <div className="sticky bottom-3 z-10 bg-[var(--gc-background)]/95 py-2">
        <button type="button" className={`${buttonClass} w-full`} onClick={onBegin}>
          Begin the first 7 days
        </button>
      </div>
    </section>
  );
}

function StoryCard({ dayTitle, kicker, story }: { dayTitle: string; kicker: string; story: string }) {
  return (
    <section className="rounded-2xl border border-[var(--gc-line)] bg-[#fcf7ee] p-4">
      <p className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: cranberry }}>
        {kicker}
      </p>
      <h2 className="mt-1 font-serif text-3xl text-[#143047]">{dayTitle}</h2>
      <p className="mt-3 text-base leading-7">{story}</p>
    </section>
  );
}

function Reaction({ state, onContinue }: { state: ChallengeState; onContinue: () => void }) {
  const copy = reactionCopy(state);
  return (
    <section className="rounded-2xl border border-[var(--gc-line)] bg-white/85 p-4" aria-live="polite">
      {copy.walkNote ? <p className="mb-3 text-sm leading-6 text-[var(--gc-brown-soft)]">{copy.walkNote}</p> : null}
      <p className="text-base leading-7">{copy.reaction}</p>
      <p className="mt-3 text-sm leading-6 font-semibold text-[#1f3d2e]">{copy.takeaway}</p>
      <p className="mt-3">
        <Link href={copy.href} className="inline-flex min-h-11 items-center text-sm font-semibold text-[#143047] underline decoration-[#d9a441] underline-offset-4">
          {copy.label}
        </Link>
      </p>
      <button type="button" className={`${buttonClass} mt-5 w-full`} onClick={onContinue}>
        {state.day >= 7 ? "See the Rescue Hero certificate" : "Continue"}
      </button>
    </section>
  );
}

function Finish({
  state,
  shareNote,
  onShare,
  onAgain,
}: {
  state: ChallengeState;
  shareNote: string;
  onShare: () => void;
  onAgain: () => void;
}) {
  const summary = useMemo(() => finishSummary(state), [state]);
  const spotlights = rescueSpotlights();
  const featured = spotlights[0]!;

  return (
    <div className="space-y-5">
      <section className="rounded-[28px] border-2 border-[#d9a441] bg-[#fcf7ee] p-5 text-center shadow-sm">
        <p className="text-xs font-semibold tracking-[0.24em] uppercase" style={{ color: cranberry }}>
          Rescue Hero Certificate
        </p>
        <RescuePortrait id={summary.goldenId} name={summary.name} className="mx-auto mt-4 h-36 w-36" />
        <h2 className="mt-3 font-serif text-3xl text-[#143047]">{summary.name}</h2>
        <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">{summary.goldenHeadline}</p>
        <p className="mt-4 font-semibold text-[#1f3d2e]">{summary.outcome}</p>
        <p className="mt-2 text-sm">
          Trust {summary.trust} · Comfort {summary.comfort}
        </p>
        <p className="mt-3 inline-flex rounded-full bg-[#1f3d2e] px-4 py-2 text-sm font-semibold text-[#fcf7ee]">{summary.badge}</p>
      </section>

      <div className="grid gap-2">
        <button type="button" className={`${buttonClass} w-full`} onClick={onShare}>
          Copy Share Text
        </button>
        <button type="button" className={`${quietButtonClass} w-full`} onClick={onAgain}>
          Play again with another Golden
        </button>
        {shareNote ? <p className="text-sm text-[var(--gc-brown-soft)]">{shareNote}</p> : null}
      </div>

      <section className="rounded-2xl border border-[var(--gc-line)] bg-white/80 p-4">
        <h2 className="font-serif text-2xl text-[#143047]">Real rescue spotlight</h2>
        <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
          These groups come from Golden Chronicle’s rescue directory. A listing is information, not an endorsement.
        </p>
        <article className="mt-4 rounded-2xl bg-[#fcf7ee] p-4">
          <h3 className="font-serif text-xl text-[#143047]">{featured.name}</h3>
          <p className="mt-1 text-sm text-[var(--gc-brown-soft)]">Serves {featured.areaServed.replace(/\.$/, "")}.</p>
          <a
            href={featured.websiteUrl}
            className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-[#143047] underline decoration-[#d9a441] underline-offset-4"
            rel="noreferrer"
            target="_blank"
          >
            Visit {featured.name}
          </a>
        </article>
        <ul className="mt-3 space-y-2 text-sm">
          {spotlights.slice(1).map((rescue) => (
            <li key={rescue.id}>
              <a href={rescue.websiteUrl} className="inline-flex min-h-11 items-center font-semibold text-[#143047] underline decoration-[#d9a441] underline-offset-4" rel="noreferrer" target="_blank">
                {rescue.name}
              </a>
              <span className="text-[var(--gc-brown-soft)]"> · {rescue.areaServed}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3">
          <Link href={rescuesPath} className="inline-flex min-h-11 items-center text-sm font-semibold text-[#143047] underline decoration-[#d9a441] underline-offset-4">
            Golden Retriever rescues by state
          </Link>
        </p>
      </section>

      <section className="rounded-2xl border border-[var(--gc-line)] bg-white/80 p-4">
        <p className="text-sm font-semibold text-[#3b2a1a]">{CHRONICLE_CTA}</p>
        <Link href="/signup" className={`${buttonClass} mt-4 w-full`}>
          {CHRONICLE_BUTTON}
        </Link>
      </section>
    </div>
  );
}
