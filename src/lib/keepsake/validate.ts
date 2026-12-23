import { registryConfig } from "@/lib/config";
import { isPhotoMilestone, type PhotoMilestone } from "@/lib/keepsake/milestones";
import { isTrimSize, type TrimSize } from "@/lib/keepsake/types";

const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseCaption(value: string): { ok: true; value: string | null } | { ok: false; message: string } {
  const caption = value.trim().replace(/\s+/g, " ");
  if (!caption) return { ok: true, value: null };
  if (caption.length > registryConfig.maxCaptionChars) return { ok: false, message: "That caption is too long." };
  return { ok: true, value: caption };
}

export function parseTakenOn(value: string): { ok: true; value: string | null } | { ok: false; message: string } {
  const raw = value.trim();
  if (!raw) return { ok: true, value: null };
  if (!datePattern.test(raw)) return { ok: false, message: "Use a real date taken." };
  const [year, month, day] = raw.split("-").map(Number);
  if (!year || !month || !day) return { ok: false, message: "Use a real date taken." };
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    return { ok: false, message: "Use a real date taken." };
  }
  const newest = new Date().getUTCFullYear() + 1;
  if (year < 1950 || year > newest) return { ok: false, message: "That date is outside the range this library keeps." };
  return { ok: true, value: raw };
}

export function parseMilestone(value: string): { ok: true; value: PhotoMilestone | null } | { ok: false; message: string } {
  const raw = value.trim();
  if (!raw) return { ok: true, value: null };
  if (!isPhotoMilestone(raw)) return { ok: false, message: "Choose a milestone from the list." };
  return { ok: true, value: raw };
}

export function parseNotifyEmail(value: string): { ok: true; value: string | null } | { ok: false; message: string } {
  const email = value.trim().toLowerCase();
  if (!email) return { ok: true, value: null };
  if (email.length > 320 || !emailPattern.test(email)) {
    return { ok: false, message: "Enter an email address for the hardcover note." };
  }
  return { ok: true, value: email };
}

export function parseBookText(input: {
  title: string;
  yearsLabel: string;
  dedication: string;
  trimSize: string;
}): { ok: true; title: string; yearsLabel: string; dedication: string; trimSize: TrimSize } | { ok: false; message: string } {
  const title = input.title.trim().replace(/\s+/g, " ");
  const yearsLabel = input.yearsLabel.trim().replace(/\s+/g, " ");
  const dedication = input.dedication.trim().replace(/\s+/g, " ");
  if (title.length < 1 || title.length > registryConfig.maxNameChars) {
    return { ok: false, message: "The book title needs to be 80 characters or fewer." };
  }
  if (yearsLabel.length > 40) return { ok: false, message: "The years line is too long." };
  if (dedication.length > registryConfig.maxDedicationChars) {
    return { ok: false, message: "The dedication is too long." };
  }
  if (!isTrimSize(input.trimSize)) return { ok: false, message: "Choose a page size." };
  return { ok: true, title, yearsLabel, dedication, trimSize: input.trimSize };
}
