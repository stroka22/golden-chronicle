"use client";

import { useState, type FormEvent } from "react";
import { buttonClass, inputClass, labelClass } from "@/components/ui";

const placeholderAddress = "support@goldenchronicle.com";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = `Golden Chronicle note from ${name.trim() || "a reader"}`;
    const body = [`From: ${name.trim() || "(no name)"}`, `Reply-to: ${email.trim() || "(no email)"}`, "", message.trim()].join(
      "\n",
    );
    const href = `mailto:${placeholderAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setNotice("Your email app should open with this message. Nothing was stored on Golden Chronicle.");
    window.location.href = href;
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 grid max-w-xl gap-4" noValidate>
      <label className={labelClass}>
        Name
        <input className={inputClass} name="name" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
      </label>
      <label className={labelClass}>
        Your email
        <input
          className={inputClass}
          name="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
        />
      </label>
      <label className={labelClass}>
        Message
        <textarea
          className={`${inputClass} min-h-36`}
          name="message"
          required
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </label>
      <p>
        <button type="submit" className={buttonClass}>
          Open email app
        </button>
      </p>
      {notice ? (
        <p role="status" className="text-sm leading-6 text-[var(--gc-brown-soft)]">
          {notice}
        </p>
      ) : null}
    </form>
  );
}

export { placeholderAddress };
