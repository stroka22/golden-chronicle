export const photoMilestones = [
  { id: "gotcha_day", label: "Gotcha Day" },
  { id: "first_birthday", label: "First Birthday" },
  { id: "graduation", label: "Graduation" },
  { id: "adventure", label: "Adventure" },
  { id: "senior_years", label: "Senior Years" },
  { id: "in_loving_memory", label: "In Loving Memory" },
] as const;

export type PhotoMilestone = (typeof photoMilestones)[number]["id"];

export function isPhotoMilestone(value: string | null | undefined): value is PhotoMilestone {
  return photoMilestones.some((item) => item.id === value);
}

export function milestoneLabel(value: string | null | undefined) {
  return photoMilestones.find((item) => item.id === value)?.label ?? null;
}
