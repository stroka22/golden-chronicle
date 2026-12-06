export const inputClass =
  "min-h-11 w-full rounded-lg border border-[#e4d3b0] bg-white/90 px-3 py-2 text-base text-[#3b2a1a]";
export const labelClass = "grid gap-1 text-sm font-semibold text-[#3b2a1a]";
export const buttonClass =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-[#143047] px-5 text-sm font-semibold text-[#fcf7ee]";
export const quietButtonClass =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-[#143047] px-4 text-sm font-semibold text-[#143047]";
export const kickerClass = "text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase";
export const dangerButtonClass =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-[#7a3030] px-4 text-sm font-semibold text-[#7a3030]";

export function Notice({ notice }: { notice?: string }) {
  if (!notice) return null;
  return (
    <p role="status" className="rounded-2xl border border-[var(--gc-line)] bg-white/80 px-4 py-3 text-sm leading-6">
      {notice.slice(0, 240)}
    </p>
  );
}
