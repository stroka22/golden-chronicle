import { costItems } from "@/data/cost-items";
import { isRecord } from "./validation";

export const currencies = ["USD", "GBP", "EUR", "CAD", "AUD"] as const;
export type Currency = (typeof currencies)[number];
export type CostLine = { id: string; label: string; amount: string; cadence: "once" | "monthly"; custom: boolean };
export type CostPlan = { currency: Currency; lines: CostLine[] };

export const initialCostPlan: CostPlan = {
  currency: "USD",
  lines: costItems.map((item) => ({ id: item.id, label: item.label, cadence: item.cadence, amount: "", custom: false })),
};

/** Work in integer cents, not repeated floating-point currency additions. */
export function amountInCents(value: string): number | null {
  const text = value.trim();
  if (!/^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/.test(text)) return null;
  const amount = Number(text);
  if (!Number.isFinite(amount) || amount < 0 || amount > 1_000_000_000) return null;
  return Math.round(amount * 100);
}

export function annualCostInCents(line: CostLine): number | null {
  const cents = amountInCents(line.amount);
  return cents === null ? null : cents * (line.cadence === "monthly" ? 12 : 1);
}

export function costTotals(lines: readonly CostLine[]) {
  const annualCents = lines.reduce((sum, line) => sum + (annualCostInCents(line) ?? 0), 0);
  return { annualCents, monthlyAverageCents: annualCents / 12 };
}

export function parseCostPlan(value: unknown): CostPlan | null {
  if (!isRecord(value) || !currencies.includes(value.currency as Currency) ||
      !Array.isArray(value.lines) || value.lines.length > 50) return null;
  const lines: CostLine[] = [];
  for (const line of value.lines) {
    if (!isRecord(line) || typeof line.id !== "string" || !line.id || line.id.length > 100 ||
        typeof line.label !== "string" || line.label.length > 80 ||
        typeof line.amount !== "string" || line.amount.length > 30 ||
        (line.cadence !== "once" && line.cadence !== "monthly") || typeof line.custom !== "boolean") return null;
    lines.push({ id: line.id, label: line.label, amount: line.amount, cadence: line.cadence, custom: line.custom });
  }
  if (new Set(lines.map((line) => line.id)).size !== lines.length) return null;
  return { currency: value.currency as Currency, lines };
}
