"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { buttonClass } from "@/components/ui";
import { CopyText } from "@/components/tools/copy-text";
import { triviaBank, type TriviaQuestion } from "@/data/trivia";
import { pickDailySet, toDateKey } from "@/lib/games/daily";
import { DAILY_TRIVIA_COUNT, recordTriviaResult, shareTriviaText } from "@/lib/games/trivia";
import { triviaStore } from "@/lib/games/stores";
import { useBrowserStore } from "@/lib/tools/browser-store";
import { GamesDataNote } from "./games-data-note";
import { panelClass, textLinkClass } from "./game-page";

function SourceLine({ question }: { question: TriviaQuestion }) {
  return <p className="mt-2 text-sm">
    Source: <a href={question.source.url} className={textLinkClass}>{question.source.title}</a> · {question.source.publisher}.
  </p>;
}

/**
 * Client-only "today": the day's set depends on the local date, so the snapshot
 * reads the clock after mount. The server snapshot stays empty, which keeps
 * hydration stable and lets React re-render once the real date is known.
 */
const todayStore = {
  subscribe() { return () => undefined; },
  getSnapshot() { return toDateKey(new Date()); },
  getServerSnapshot() { return ""; },
};

export function DailyTrivia() {
  const { value: state, ready, error, setValue, clear } = useBrowserStore(triviaStore);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [step, setStep] = useState(0);
  const [sessionResult, setSessionResult] = useState<{ score: number; total: number } | null>(null);
  const dateKey = useSyncExternalStore(todayStore.subscribe, todayStore.getSnapshot, todayStore.getServerSnapshot);

  const questions = useMemo(
    () => (dateKey === "" ? [] : pickDailySet(triviaBank, dateKey, DAILY_TRIVIA_COUNT)),
    [dateKey],
  );
  const todayRecord = dateKey === "" ? undefined : state.history.find((record) => record.date === dateKey);
  const done = sessionResult !== null || todayRecord !== undefined;
  const total = questions.length || todayRecord?.total || DAILY_TRIVIA_COUNT;
  const score = sessionResult !== null ? sessionResult.score : (todayRecord?.score ?? 0);
  const current = questions[step];
  const currentAnswer = current === undefined ? undefined : answers[current.id];
  const answeredCount = currentAnswer === undefined ? step : step + 1;
  const correctPick = currentAnswer !== undefined && currentAnswer === current.answerIndex;

  function finish() {
    if (questions.length === 0 || dateKey === "") return;
    const correct = questions.filter((question) => answers[question.id] === question.answerIndex).length;
    if (todayRecord === undefined) setValue((current) => recordTriviaResult(current, dateKey, correct, questions.length));
    setSessionResult({ score: correct, total: questions.length });
  }

  function resetSession() {
    setAnswers({});
    setStep(0);
    setSessionResult(null);
  }

  if (dateKey === "" || questions.length === 0) {
    return <div className="space-y-6">
      <GamesDataNote ready={ready} error={error} onReset={() => { clear(); resetSession(); }} scopeLabel="this game’s saved scores" scopeNote="Trivia history, streak, and best score for this game are reset; other games keep theirs." />
      <section className={panelClass} aria-labelledby="trivia-heading">
        <h2 id="trivia-heading" className="text-2xl">Loading today’s questions…</h2>
        <p className="mt-3 text-sm leading-7">The five questions for today are chosen on your device from your local date, so they appear right after the page loads.</p>
      </section>
    </div>;
  }

  const shareText = shareTriviaText({ dateKey, score, total, streak: state.streak.current, best: state.best });

  return <div className="space-y-6">
    <GamesDataNote ready={ready} error={error} onReset={() => { clear(); resetSession(); }} scopeLabel="this game’s saved scores" scopeNote="Trivia history, streak, and best score for this game are reset; other games keep theirs." />
    {done ? <>
      <section className="rounded-2xl bg-[#143047] p-6 text-[#fcf7ee]" aria-labelledby="trivia-result-heading">
        <h2 id="trivia-result-heading" className="text-3xl">Today’s set: {score} of {total} correct</h2>
        <p className="mt-3 leading-7">
          {todayRecord !== undefined && sessionResult === null
            ? "You already finished today’s set — come back tomorrow, when your local date picks five new questions."
            : "That’s today’s set finished. Come back tomorrow, when your local date picks five new questions."}
        </p>
        <p className="mt-3 text-sm leading-7">Current streak: {state.streak.current} {state.streak.current === 1 ? "day" : "days"} · Longest streak: {state.streak.longest} · Best day: {state.best}/{total}.</p>
        <p className="mt-3 text-sm leading-7">Set for {dateKey} (your local date). Same date, same five questions — computed entirely in this browser.</p>
      </section>
      <section className={panelClass} aria-labelledby="trivia-share-heading">
        <h2 id="trivia-share-heading" className="text-2xl">Share your result</h2>
        <p className="mt-3 text-sm leading-7">Copy your result as plain text. Nothing is posted anywhere by this page.</p>
        <div className="mt-3"><CopyText text={shareText} label="Copy my result as text" /></div>
      </section>
      <section className={panelClass} aria-labelledby="trivia-review-heading">
        <h2 id="trivia-review-heading" className="text-2xl">Today’s five questions</h2>
        <ol className="mt-4 space-y-4">
          {questions.map((question, index) => {
            const picked = answers[question.id];
            return <li key={question.id} className="rounded-xl border border-[#e4d3b0] p-4">
              <h3 className="text-xl">{index + 1}. {question.question}</h3>
              {picked === undefined ? null : <p className="mt-2 text-sm font-semibold">
                {picked === question.answerIndex ? "You answered correctly." : `You picked “${question.options[picked]}”. The correct answer is “${question.options[question.answerIndex]}”.`}
              </p>}
              {picked === undefined ? <p className="mt-2 text-sm font-semibold">Correct answer: “{question.options[question.answerIndex]}”.</p> : null}
              <p className="mt-2 text-sm leading-7">{question.explanation}</p>
              <SourceLine question={question} />
            </li>;
          })}
        </ol>
      </section>
    </> : <>
      <section className={panelClass} aria-labelledby="trivia-heading">
        <h2 id="trivia-heading" className="text-2xl">Question {step + 1} of {questions.length} · {dateKey}</h2>
        <p className="mt-2 text-sm leading-7">Chosen from a bank of {triviaBank.length} questions by a seeded shuffle of your local date — the same date always gets the same five. Streak: {state.streak.current} {state.streak.current === 1 ? "day" : "days"} · Best day: {state.best}/{total}.</p>
        <label htmlFor="trivia-progress" className="mt-4 block text-sm font-semibold">{answeredCount} of {questions.length} answered</label>
        <progress id="trivia-progress" className="mt-2 h-4 w-full" value={answeredCount} max={questions.length} />
        <div className="mt-6">
          <h3 className="font-serif text-2xl leading-9">{current.question}</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {current.options.map((option, index) => {
              const isCorrectOption = index === current.answerIndex;
              const isPicked = currentAnswer === index;
              const stateClass = currentAnswer === undefined
                ? "border-[#e4d3b0] bg-white/80"
                : isPicked && !isCorrectOption
                  ? "border-[#7a3030] bg-white/80"
                  : isCorrectOption
                    ? "border-[#2e6b3f] bg-[#eef3e6]"
                    : "border-[#e4d3b0] bg-white/60";
              return <button
                key={option}
                type="button"
                className={`min-h-11 rounded-xl border p-4 text-left text-sm leading-7 ${stateClass}`}
                disabled={currentAnswer !== undefined}
                aria-label={`${option}${currentAnswer === undefined ? "" : isCorrectOption ? " — correct answer" : isPicked ? " — your answer" : ""}`}
                onClick={() => setAnswers((existing) => ({ ...existing, [current.id]: index }))}
              >
                {option}
                {currentAnswer !== undefined && isCorrectOption ? <span className="mt-1 block font-semibold">Correct answer</span> : null}
                {currentAnswer !== undefined && isPicked && !isCorrectOption ? <span className="mt-1 block font-semibold">Your answer</span> : null}
              </button>;
            })}
          </div>
          {currentAnswer !== undefined ? <div className="mt-5 rounded-xl bg-[#f6e8c9] p-4" aria-live="polite">
            <p className="font-serif text-xl">{correctPick ? "Correct!" : "Not quite."}</p>
            {!correctPick ? <p className="mt-1 text-sm font-semibold">The answer is “{current.options[current.answerIndex]}”.</p> : null}
            <p className="mt-2 text-sm leading-7">{current.explanation}</p>
            <SourceLine question={current} />
          </div> : null}
          {currentAnswer !== undefined ? <div className="mt-5">
            {step + 1 < questions.length
              ? <button type="button" className={buttonClass} onClick={() => setStep((value) => value + 1)}>Next question</button>
              : <button type="button" className={buttonClass} onClick={finish}>See my score</button>}
          </div> : null}
        </div>
      </section>
    </>}
  </div>;
}
