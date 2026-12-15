"use client";

import { useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useFormStatus } from "react-dom";
import { offChoiceFor, privacyFromSwitch } from "@/lib/chronicle-extras";
import type { ChroniclePrivacy } from "@/lib/config";

type OffChoice = Exclude<ChroniclePrivacy, "public">;

function SavingNote() {
  const { pending } = useFormStatus();
  return (
    <p aria-live="polite" className="min-h-5 text-sm text-[var(--gc-brown-soft)]">
      {pending ? "Saving…" : ""}
    </p>
  );
}

function Controls({
  privacy,
  onChange,
  disabled,
}: {
  privacy: ChroniclePrivacy;
  onChange: (next: ChroniclePrivacy) => void;
  disabled?: boolean;
}) {
  const id = useId();
  const on = privacy === "public";
  const [offChoice, setOffChoice] = useState<OffChoice>(offChoiceFor(privacy));
  const choose = (choice: OffChoice) => {
    setOffChoice(choice);
    onChange(privacyFromSwitch(false, choice));
  };

  return (
    <div className="grid gap-4">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p id={id + "-label"} className="text-lg font-semibold text-[#3b2a1a]">
            Public
          </p>
          <p id={id + "-state"} className="mt-1 text-sm leading-6 text-[var(--gc-brown-soft)]">
            {on
              ? "On. Listed in the registry, and anyone can read it."
              : privacy === "link"
                ? "Off. Not listed. Only people with the secret link can open it."
                : "Off. Not listed. Private, so only you can open it."}
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-labelledby={id + "-label"}
          aria-describedby={id + "-state"}
          disabled={disabled}
          onClick={() => onChange(privacyFromSwitch(!on, offChoice))}
          className={
            "relative inline-flex h-11 w-[4.5rem] shrink-0 items-center rounded-full border-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#143047] disabled:opacity-60 " +
            (on ? "border-[#1f4d3a] bg-[#1f4d3a]" : "border-[#c9b48a] bg-[#efe4cf]")
          }
        >
          <span className="sr-only">{on ? "Public is on" : "Public is off"}</span>
          <span
            aria-hidden="true"
            className={
              "absolute top-1/2 size-8 -translate-y-1/2 rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.2)] transition-[left] " +
              (on ? "left-[calc(100%-2.25rem)]" : "left-1")
            }
          />
          <span aria-hidden="true" className={"absolute text-[11px] font-bold tracking-wide uppercase " + (on ? "left-2.5 text-[#f8f2e7]" : "right-2 text-[#6a4b2a]")}>
            {on ? "On" : "Off"}
          </span>
        </button>
      </div>
      {!on ? (
        <fieldset className="grid gap-2 rounded-2xl border border-[var(--gc-line)] bg-white/70 p-3" disabled={disabled}>
          <legend className="px-1 text-sm font-semibold text-[#3b2a1a]">While it is not public</legend>
          {(
            [
              { value: "private", title: "Private", text: "Only you." },
              { value: "link", title: "Secret link", text: "Anyone you send the link to, and no one else." },
            ] as const
          ).map((option) => (
            <label
              key={option.value}
              className={
                "flex min-h-11 cursor-pointer items-start gap-3 rounded-xl px-3 py-2 text-sm leading-6 " +
                (offChoice === option.value ? "bg-[#fcf7ee] ring-1 ring-[#d9a441]" : "")
              }
            >
              <input
                className="mt-1 size-4 accent-[#1f4d3a]"
                type="radio"
                name={id + "-off"}
                value={option.value}
                checked={offChoice === option.value}
                onChange={() => choose(option.value)}
              />
              <span>
                <span className="font-semibold">{option.title}.</span> {option.text}
              </span>
            </label>
          ))}
        </fieldset>
      ) : null}
    </div>
  );
}

/** Privacy inside a larger form (begin a Chronicle). Posts as the "privacy" field. */
export function PrivacyField({ initial = "private" }: { initial?: ChroniclePrivacy }) {
  const [privacy, setPrivacy] = useState<ChroniclePrivacy>(initial);
  return (
    <div className="grid gap-2">
      <p className="text-sm font-semibold">Who can see this Chronicle</p>
      <input type="hidden" name="privacy" value={privacy} />
      <Controls privacy={privacy} onChange={setPrivacy} />
    </div>
  );
}

/** The dashboard switch. Each change saves at once through the given server action. */
export function PrivacySwitch({
  chronicleId,
  privacy: saved,
  action,
}: {
  chronicleId: string;
  privacy: ChroniclePrivacy;
  action: (formData: FormData) => Promise<void>;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [privacy, setPrivacy] = useState<ChroniclePrivacy>(saved);
  const change = (next: ChroniclePrivacy) => {
    if (next === privacy) return;
    flushSync(() => setPrivacy(next));
    formRef.current?.requestSubmit();
  };
  return (
    <form ref={formRef} action={action} className="grid gap-2">
      <input type="hidden" name="chronicle_id" value={chronicleId} />
      <input type="hidden" name="privacy" value={privacy} />
      <Controls privacy={privacy} onChange={change} />
      <SavingNote />
      <noscript>
        <button type="submit">Save privacy</button>
      </noscript>
    </form>
  );
}
