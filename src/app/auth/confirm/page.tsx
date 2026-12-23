import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { type EmailOtpType } from "@supabase/supabase-js";
import { buttonClass } from "@/components/ui";
import { safeNextPath } from "@/lib/http";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Finish signing in",
  robots: { index: false, follow: false },
};

const otpTypes = new Set<EmailOtpType>(["signup", "invite", "magiclink", "recovery", "email_change", "email"]);

function invalidLogin(next: string) {
  const params = new URLSearchParams({
    notice: "That sign-in link is invalid or has expired. Request a new one.",
    next,
  });
  return `/login?${params.toString()}`;
}

async function finishSignIn(formData: FormData) {
  "use server";
  const next = safeNextPath(String(formData.get("next") ?? "/dashboard"));
  const tokenHash = String(formData.get("token_hash") ?? "");
  const type = String(formData.get("type") ?? "");
  const code = String(formData.get("code") ?? "");

  const supabase = await createClient();
  if (!supabase) redirect("/login?notice=" + encodeURIComponent("The registry is not connected yet."));

  if (tokenHash && otpTypes.has(type as EmailOtpType)) {
    const { error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type: type as EmailOtpType,
    });
    if (!error) redirect(next);
  } else if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) redirect(next);
  }

  redirect(invalidLogin(next));
}

export default async function ConfirmSignInPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; token_hash?: string; type?: string; code?: string; error?: string }>;
}) {
  const params = await searchParams;
  const next = safeNextPath(params.next);
  const tokenHash = params.token_hash ?? "";
  const type = params.type ?? "";
  const code = params.code ?? "";
  const hasToken = Boolean(tokenHash && otpTypes.has(type as EmailOtpType));
  const hasCode = Boolean(code);

  if (params.error || (!hasToken && !hasCode)) redirect(invalidLogin(next));

  return (
    <article className="mx-auto max-w-lg px-4 py-16 sm:px-8">
      <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">Golden Chronicle</p>
      <h1 className="mt-4 text-4xl">Finish signing in</h1>
      <p className="mt-4 text-lg leading-8 text-[var(--gc-brown-soft)]">
        Tap the button to open your Chronicles.
      </p>
      <form action={finishSignIn} className="mt-8">
        <input type="hidden" name="next" value={next} />
        {hasToken ? (
          <>
            <input type="hidden" name="token_hash" value={tokenHash} />
            <input type="hidden" name="type" value={type} />
          </>
        ) : (
          <input type="hidden" name="code" value={code} />
        )}
        <button type="submit" className={buttonClass}>
          Continue to my Chronicles
        </button>
      </form>
      <p className="mt-8 text-sm leading-6 text-[var(--gc-brown-soft)]">
        On an iPhone, this page can open inside your email app. To stay signed in in Safari, go back to the Sign in page in Safari and enter the 6-digit code from the email instead of tapping Continue here.
      </p>
    </article>
  );
}
