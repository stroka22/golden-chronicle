export type LifeStage = "puppy" | "adult" | "senior";

export type SensitivityId =
  | "chicken"
  | "beef"
  | "dairy"
  | "wheat"
  | "soy"
  | "grain-free";

export type ProductKind = "food" | "treat";

export type Verdict = "green" | "yellow" | "red";

export type FlagSeverity = "red" | "caution" | "positive" | "info";

export type SourceRef = {
  title: string;
  publisher: string;
  url: string;
};

export type AnalysisFlag = {
  id: string;
  severity: FlagSeverity;
  title: string;
  detail: string;
  matched: string[];
  source?: SourceRef;
};

export type AafcoFinding = {
  present: boolean;
  statement: string | null;
  method: "nutrient-profiles" | "feeding-trial" | "unknown" | null;
  lifeStageText: string | null;
  largeBreedGrowth: boolean;
  intermittentOnly: boolean;
  notes: string[];
};

export type AnalyzeInput = {
  ingredientsText: string;
  productName?: string;
  brand?: string;
  kind?: ProductKind;
  aafcoText?: string;
  sensitivities?: SensitivityId[];
  lifeStage?: LifeStage;
};

export type AnalysisResult = {
  verdict: Verdict;
  verdictLabel: string;
  score: number;
  productName: string;
  brand: string;
  kind: ProductKind;
  ingredients: string[];
  redFlags: AnalysisFlag[];
  cautionFlags: AnalysisFlag[];
  positiveSignals: AnalysisFlag[];
  aafco: AafcoFinding;
  askVet: string[];
  disclaimer: string;
};

export type CatalogProduct = {
  id: string;
  brand: string;
  name: string;
  kind: ProductKind;
  barcodes: string[];
  ingredients: string;
  aafco?: string;
  sourceUrl: string;
  sourceLabel: string;
  checked: string;
};

export type SamplePreset = {
  id: string;
  label: string;
  blurb: string;
  productId: string;
};
