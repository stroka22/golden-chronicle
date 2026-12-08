export type DirectoryCard = {
  id: string;
  name: string;
  area: string;
  base: string | null;
  href: string | null;
  linkLabel: string;
  note: string | null;
  placement: "based-here" | "also-serves";
  /** Shown when placement is also-serves. Example: “Serves this state, based in Ohio”. */
  placementLabel?: string | null;
  /** Short public label, such as “GRCA rescue network” or “Verified Dec 2026”. */
  sourceTag?: string | null;
};

export type DirectorySection = {
  id: string;
  label: string;
  cards: DirectoryCard[];
};
