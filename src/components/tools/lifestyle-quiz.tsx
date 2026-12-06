"use client";

import { useState, type FormEvent } from "react";
import { buttonClass, quietButtonClass } from "@/components/ui";
import { lifestyleQuestions } from "@/data/lifestyle-quiz";
import { scoreQuiz } from "@/lib/tools/quiz";
import { CopyText } from "./copy-text";
import { panelClass } from "./tool-page";

export function LifestyleQuiz() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<ReturnType<typeof scoreQuiz> | null>(null);
  const [status, setStatus] = useState("");
  const answered = scoreQuiz(lifestyleQuestions, answers).answered;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = scoreQuiz(lifestyleQuestions, answers);
    if (!next.complete) { setStatus("Answer each question before seeing your planning breakdown."); return; }
    setResult(next); setStatus("");
  }

  const shareText = result ? `Golden Chronicle lifestyle-fit quiz: ${result.total}/${result.maxScore}. ${result.band.title}. ${result.planningAreas.length ? `A Golden may need extra planning in: ${result.planningAreas.join("; ")}.` : "No extra-planning area was flagged by these answers."} This is an editorial planning quiz, not a validated assessment or a promise of fit.` : "";

  return <div className="space-y-6">
    <section className={panelClass} aria-labelledby="quiz-heading">
      <h2 id="quiz-heading" className="text-2xl">Start with your real routine</h2>
      <p className="mt-3 text-sm leading-7">Choose the closest answer today, not the one you wish were true. No answer makes you a good or bad owner. Answers are not saved or sent; sharing is text-only and happens only when you choose to copy.</p>
      <label htmlFor="fit-progress" className="mt-4 block text-sm font-semibold">{answered} of {lifestyleQuestions.length} questions answered</label>
      <progress id="fit-progress" className="mt-2 h-4 w-full" value={answered} max={lifestyleQuestions.length} />
      <form onSubmit={submit} className="mt-6 space-y-7">
        {lifestyleQuestions.map((question, index) => <fieldset key={question.id} className="rounded-xl border border-[#e4d3b0] p-4 sm:p-5">
          <legend className="px-2 font-serif text-xl">{index + 1}. {question.title}</legend>
          <p id={`${question.id}-prompt`} className="mb-4 text-sm leading-7">{question.prompt}</p>
          <div className="space-y-3">
            {question.answers.map((answer) => <label key={answer.id} className={`flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm leading-7 ${answers[question.id] === answer.id ? "border-[#143047] bg-[#f6e8c9]" : "border-[#e4d3b0] bg-white/80"}`}>
              <input type="radio" name={question.id} value={answer.id} required checked={answers[question.id] === answer.id} aria-describedby={`${question.id}-prompt`} className="mt-1 size-5 shrink-0" onChange={() => { setAnswers((current) => ({ ...current, [question.id]: answer.id })); setResult(null); setStatus(""); }} />
              <span className="flex-1">{answer.text}<span className="mt-1 block font-semibold">{answer.points} {answer.points === 1 ? "point" : "points"}</span></span>
            </label>)}
          </div>
        </fieldset>)}
        <div className="flex flex-wrap gap-3">
          <button type="submit" className={buttonClass}>See my planning breakdown</button>
          <button type="button" className={quietButtonClass} onClick={() => { setAnswers({}); setResult(null); setStatus("Answers cleared."); }}>Start again</button>
        </div>
      </form>
    </section>
    <div aria-live="polite" aria-atomic="true">
      {result ? <section className="rounded-2xl bg-[#143047] p-6 text-[#fcf7ee]" aria-labelledby="fit-result">
        <h2 id="fit-result" className="text-3xl">{result.band.title}</h2>
        <p className="mt-3 text-lg">{result.total} of {result.maxScore} planning points</p>
        <p className="mt-3 leading-7">{result.band.advice}</p>
        <p className="mt-4 leading-7">{result.planningAreas.length ? `A Golden may need extra planning in: ${result.planningAreas.join("; ")}.` : "No extra-planning area was flagged by your answers. That is not a guarantee of fit; the individual dog and your changing circumstances still matter."}</p>
      </section> : <p className="text-sm">{status}</p>}
    </div>
    {result ? <section className={panelClass} aria-labelledby="quiz-breakdown">
      <h2 id="quiz-breakdown" className="text-2xl">Why you got this result</h2>
      <p className="mt-3 text-sm leading-7">Each 2-point answer adds more support to the plan; a 0- or 1-point answer identifies an unresolved or partly planned area. No points are subtracted.</p>
      <ol className="mt-5 space-y-4">
        {result.breakdown.map(({ question, answer }) => <li key={question.id} className="rounded-xl border border-[#e4d3b0] p-4">
          <h3 className="text-xl">{question.title} · {answer!.points}/2</h3>
          <p className="mt-2 text-sm leading-7">Your answer: {answer!.text}</p>
          <p className="mt-2 text-sm font-semibold">{answer!.points === 2 ? "Supports your current plan." : answer!.points === 1 ? "Partly planned; an area to strengthen." : "Unresolved right now; an area to plan."}</p>
          <p className="mt-2 text-sm leading-7">{question.advice}</p>
        </li>)}
      </ol>
      <div className="mt-5"><CopyText text={shareText} label="Copy my result as text" /></div>
    </section> : null}
  </div>;
}
