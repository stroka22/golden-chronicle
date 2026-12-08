import { Notice } from "@/components/ui";
import { buttonClass, inputClass, labelClass } from "@/components/ui";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { sendMagicLink } from "@/server/actions";

export function MagicLinkForm({
  next,
  notice,
  submitLabel,
}: {
  next: string;
  notice?: string;
  submitLabel: string;
}) {
  const configured = isSupabaseConfigured();

  return (
    <>
      <div className="mt-6">
        <Notice notice={notice} />
      </div>
      {configured ? (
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
      ) : (
        <p className="mt-8 rounded-2xl border border-[var(--gc-line)] bg-white/70 px-4 py-3 text-sm leading-6">
          The registry is not connected yet. Public pages remain open.
        </p>
      )}
    </>
  );
}
