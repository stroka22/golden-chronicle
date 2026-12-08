"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export type RescuePickerGroup = {
  label: string;
  options: readonly { code: string; name: string }[];
};

export function RescueStatePicker({
  selected,
  groups,
  path,
}: {
  selected: string;
  groups: readonly RescuePickerGroup[];
  path: string;
}) {
  const router = useRouter();

  useEffect(() => {
    if (!selected) return;
    document.getElementById("rescue-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [selected]);

  function go(code: string) {
    const href = code ? `${path}?state=${code.toLowerCase()}#rescue-results` : path;
    router.push(href, { scroll: false });
  }

  return (
    <form action={path} method="get" className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
      <div className="min-w-0 flex-1">
        <label htmlFor="rescue-region" className="text-sm font-semibold text-[var(--gc-brown-deep)]">
          State or province
        </label>
        <select
          id="rescue-region"
          name="state"
          value={selected}
          onChange={(event) => go(event.target.value)}
          className="mt-2 min-h-11 w-full rounded-xl border border-[var(--gc-line)] bg-white/80 px-3 text-base text-[var(--gc-brown-deep)]"
        >
          <option value="">Choose a state or province</option>
          {groups.map((group) => (
            <optgroup key={group.label} label={group.label}>
              {group.options.map((option) => (
                <option key={option.code} value={option.code.toLowerCase()}>
                  {option.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>
      <button
        type="submit"
        className="rescue-noscript-only inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--gc-accent)] px-5 text-sm font-semibold text-[var(--gc-surface)]"
      >
        Show rescues
      </button>
    </form>
  );
}
