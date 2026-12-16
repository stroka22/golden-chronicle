import { Notice } from "@/components/ui";
import { buttonClass, inputClass, labelClass, quietButtonClass } from "@/components/ui";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { sendMagicLink, verifySignInCode } from "@/server/actions";

export function MagicLinkForm({
  next,
  notice,
  submitLabel,
  sentEmail,
}: {
  next: string;
  notice?: string;
  submitLabel: string;
  /** Email remembered from the last link request in this browser, to fill in the code form. */
  sentEmail?: string;
  /** Open the code section, for example after a code did not work. */
}) {
  const configured = isSupabaseConfigured();
  return (
    <>
      <div className="mt-6">
        <Notice notice={notice} />
      </div>
      {configured ? (
        <>
          <form action={sendMagicLink} className="mt-8 grid gap-4">
            <input type="hidden" name="next" value={next} />
            <label className={labelClass} htmlFor="email">
              Email
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={320}
                className={inputClass}
              />
            </label>
            <button type="submit" className={buttonClass}>
              {submitLabel}
            </button>
          </form>

          <section className="mt-8 rounded-2xl border border-[var(--gc-line)] bg-white/70 px-4 py-4">
            <h2 className="text-xl">Enter the code from the email</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
              Stay in this browser. Open the email only to read the 6-digit code, then type it here. You do not need to tap the link, and you do not need to copy it. Each code works once.
            </p>
            <form action={verifySignInCode} className="mt-4 grid gap-4 pb-2">
              <input type="hidden" name="next" value={next} />
              <label className={labelClass} htmlFor="code-email">
                Email
                <input
                  id="code-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={320}
                  defaultValue={sentEmail ?? ""}
                  className={inputClass}
                />
              </label>
              <label className={labelClass} htmlFor="code">
                Code from the email
                <input
                  id="code"
                  name="code"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9 ]{6,12}"
                  required
                  maxLength={12}
                  className={inputClass + " tracking-[0.3em]"}
                />
              </label>
              <button type="submit" className={quietButtonClass}>
                Sign in with the code
              </button>
            </form>
          </section>
        </>
      ) : (
        <p className="mt-8 rounded-2xl border border-[var(--gc-line)] bg-white/70 px-4 py-3 text-sm leading-6">
          The registry is not connected yet. Public pages remain open.
        </p>
      )}
    </>
  );
}
