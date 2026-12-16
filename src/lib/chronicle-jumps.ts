// Sections the owner's Chronicle editor mini menu jumps to, in page order.
export type ChronicleJump = { id: string; label: string };

export const chronicleJumps: readonly ChronicleJump[] = [
  { id: "title-page", label: "Title page" },
  { id: "privacy", label: "Privacy" },
  { id: "personality", label: "Personality" },
  { id: "grooming", label: "Grooming Records" },
  { id: "chapters", label: "Chapters" },
  { id: "milestones", label: "Life" },
  { id: "photographs", label: "Photos and films" },
  { id: "care-plan", label: "Health and eating" },
  { id: "vet-schedule", label: "Vet Records" },
  { id: "weights", label: "Weight log" },
  { id: "health", label: "Health history" },
];
