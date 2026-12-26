"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#1F4A38]/40 px-5 text-sm font-semibold text-[#1F4A38] hover:bg-[#1F4A38]/5"
    >
      Print this page
    </button>
  );
}
