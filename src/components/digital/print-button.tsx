"use client";

export function PrintButton() {
  return (
    <button type="button" className="ec-print" onClick={() => window.print()}>
      Print card
    </button>
  );
}
