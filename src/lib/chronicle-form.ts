import { registryConfig, type ChroniclePrivacy, type ChronicleStatus, type DateKind } from "@/lib/config";
import { isValidSlug } from "@/lib/slug";

export type ChronicleInput = {
  name: string;
  slug: string | null;
  status: ChronicleStatus;
  dateKind: DateKind;
  birthDate: string | null;
  passingDate: string | null;
  location: string | null;
  dedication: string | null;
  privacy: ChroniclePrivacy;
};

export type FieldResult<T> = { ok: true; value: T } | { ok: false; message: string };

function textOrNull(value: FormDataEntryValue | null, max: number) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim().replace(/\s+/g, " ");
  if (!trimmed) return null;
  return trimmed.slice(0, max);
}

function dateOrNull(value: FormDataEntryValue | null) {
  if (typeof value !== "string" || !value) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  return value;
}

export function parseChronicleForm(formData: FormData, options: { slugRequired: boolean }): FieldResult<ChronicleInput> {
  const name = textOrNull(formData.get("name"), registryConfig.maxNameChars);
  if (!name) return { ok: false, message: "A Chronicle needs a name." };

  const statusValue = formData.get("status");
  const status: ChronicleStatus = statusValue === "in_loving_memory" ? "in_loving_memory" : "living";
  const dateKind: DateKind = formData.get("date_kind") === "adoption" ? "adoption" : "birth";
  const privacyValue = formData.get("privacy");
  const privacy: ChroniclePrivacy =
    privacyValue === "public" || privacyValue === "link" || privacyValue === "private"
      ? privacyValue
      : "private";

  const birthDate = dateOrNull(formData.get("birth_date"));
  const passingDate = dateOrNull(formData.get("passing_date"));

  if (formData.get("birth_date") && !birthDate) {
    return { ok: false, message: "The birth or adoption date is not a valid date." };
  }
  if (formData.get("passing_date") && !passingDate) {
    return { ok: false, message: "The passing date is not a valid date." };
  }
  if (status === "living" && passingDate) {
    return {
      ok: false,
      message: "Choose In Loving Memory to record a passing date, or clear that date.",
    };
  }
  if (birthDate && passingDate && passingDate < birthDate) {
    return { ok: false, message: "The passing date cannot come before the earlier date." };
  }

  let slug: string | null = null;
  const slugRaw = formData.get("slug");
  if (typeof slugRaw === "string" && slugRaw.trim()) {
    slug = slugRaw.trim().toLowerCase();
    if (!isValidSlug(slug)) {
      return {
        ok: false,
        message: "The web address may use lowercase letters, numbers, and hyphens.",
      };
    }
  } else if (options.slugRequired) {
    return { ok: false, message: "A web address is required." };
  }

  return {
    ok: true,
    value: {
      name,
      slug,
      status,
      dateKind,
      birthDate,
      passingDate,
      location: textOrNull(formData.get("location"), registryConfig.maxLocationChars),
      dedication: textOrNull(formData.get("dedication"), registryConfig.maxDedicationChars),
      privacy,
    },
  };
}

export function parseTitledBody(
  formData: FormData,
  limits: { bodyMax: number; bodyRequired: boolean },
): FieldResult<{ title: string; body: string | null; date: string | null }> {
  const title = textOrNull(formData.get("title"), registryConfig.maxTitleChars);
  if (!title) return { ok: false, message: "A title is required." };
  const bodyRaw = formData.get("body");
  const body = typeof bodyRaw === "string" ? bodyRaw.trim() : "";
  if (body.length > limits.bodyMax) {
    return { ok: false, message: "That passage is too long for a Chronicle." };
  }
  if (limits.bodyRequired && !body) {
    return { ok: false, message: "The passage cannot be empty." };
  }
  const date = dateOrNull(formData.get("record_date"));
  if (formData.get("record_date") && !date) {
    return { ok: false, message: "That date is not valid." };
  }
  return { ok: true, value: { title, body: body || null, date } };
}
