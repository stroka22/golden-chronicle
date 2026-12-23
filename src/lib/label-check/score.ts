import { checkAafco } from "./aafco";
import { findMatchingIngredients, firstIngredients, parseIngredients } from "./parse";
import { matchSensitivities } from "./sensitivities";
import { DISCLAIMER, labelCheckSources as sources } from "./sources";
import type { AnalysisFlag, AnalysisResult, AnalyzeInput, ProductKind, Verdict } from "./types";

const NAMED_PROTEIN =
  /\b(chicken|turkey|duck|beef|lamb|salmon|whitefish|fish|herring|mackerel|sardine|hake|pork|venison|bison|rabbit|egg|eggs|liver)\b/;

const GRAINS = /\b(rice|wheat|corn|barley|oat|oats|oatmeal|sorghum|millet|rye|quinoa)\b/;

const LEGUMES =
  /\b(peas?|pea protein|pea flour|pea starch|pea fiber|lentils?|chickpeas?|chick peas?|pinto beans?|navy beans?|beans?|legumes?)\b/;

const SAFETY_RULES: {
  id: string;
  title: string;
  detail: string;
  patterns: RegExp[];
  source: (typeof sources)[keyof typeof sources];
}[] = [
  {
    id: "xylitol",
    title: "Xylitol or birch sugar",
    detail: "The label lists xylitol or birch sugar. The FDA and ASPCA warn that xylitol is dangerous for dogs.",
    patterns: [/\bxylitol\b/, /\bbirch sugar\b/, /\bwood sugar\b/, /\bbirch bark\b/],
    source: sources.fdaXylitol,
  },
  {
    id: "grapes",
    title: "Grapes or raisins",
    detail: "The label lists grapes, raisins, or a related dried grape. The ASPCA and FDA say grapes and raisins can be poisonous to dogs.",
    patterns: [/\bgrapes?\b/, /\braisins?\b/, /\bsultanas?\b/, /\bcurrants?\b/],
    source: sources.fdaGrapes,
  },
  {
    id: "allium",
    title: "Onion, garlic, or related allium",
    detail: "The label lists onion, garlic, or a related allium (including garlic oil or powder). The ASPCA lists onion and garlic among foods to avoid feeding pets.",
    patterns: [/\bonions?\b/, /\bgarlic\b/, /\bleeks?\b/, /\bchives?\b/, /\ballium\b/],
    source: sources.aspcaFoods,
  },
  {
    id: "macadamia",
    title: "Macadamia nuts",
    detail: "The label lists macadamia nuts. The ASPCA lists macadamia nuts among foods that can be toxic to dogs.",
    patterns: [/\bmacadamia\b/],
    source: sources.aspcaFoods,
  },
  {
    id: "propylene-glycol",
    title: "Propylene glycol",
    detail:
      "The label lists propylene glycol, a humectant used in some soft treats. The FDA prohibits propylene glycol in cat food. For a dog, treat this as a label fact to review with your veterinarian rather than a diagnosis.",
    patterns: [/\bpropylene glycol\b/],
    source: sources.fdaPropyleneGlycolCats,
  },
  {
    id: "ethoxyquin",
    title: "Ethoxyquin",
    detail: "The label lists ethoxyquin, a preservative some owners choose to avoid. This is a label fact, not a diagnosis.",
    patterns: [/\bethoxyquin\b/],
    source: sources.aafcoLabels,
  },
  {
    id: "bha-bht",
    title: "BHA or BHT",
    detail: "The label lists BHA or BHT as a preservative. Some owners prefer mixed tocopherols instead; ask your vet if this matters for your dog.",
    patterns: [/\bbha\b/, /\bbht\b/, /\bbutylated hydroxyanisole\b/, /\bbutylated hydroxytoluene\b/],
    source: sources.aafcoLabels,
  },
  {
    id: "dyes",
    title: "Artificial color",
    detail: "The label lists an artificial dye or titanium dioxide. These colors are cosmetic on a treat or kibble and are not needed for nutrition.",
    patterns: [
      /\bred 40\b/,
      /\byellow 5\b/,
      /\byellow 6\b/,
      /\bblue 1\b/,
      /\bblue 2\b/,
      /\bfd&c\b/,
      /\bartificial color/,
      /\btitanium dioxide\b/,
    ],
    source: sources.aafcoLabels,
  },
  {
    id: "added-sugar",
    title: "Added sugar or sugar alcohol",
    detail: "The label lists corn syrup, added sugar, or sorbitol. Extra sugar is a poor fit for weight-prone Goldens and is worth asking your vet about.",
    patterns: [/\bcorn syrup\b/, /\bhigh fructose\b/, /\bsorbitol\b/, /\bcane sugar\b/, /\bsugar\b/],
    source: sources.wsavaTreats,
  },
];

function flag(
  id: string,
  severity: AnalysisFlag["severity"],
  title: string,
  detail: string,
  matched: string[],
  source?: AnalysisFlag["source"],
): AnalysisFlag {
  return { id, severity, title, detail, matched, source };
}

function detectKind(ingredientsText: string, aafcoText: string | undefined, hinted?: ProductKind): ProductKind {
  if (hinted) return hinted;
  const blob = `${ingredientsText} ${aafcoText ?? ""}`.toLowerCase();
  if (/intermittent or supplemental/.test(blob) || /\btreats?\b/.test(blob)) return "treat";
  return "food";
}

function unnamedByproducts(ingredients: readonly string[]): string[] {
  return findMatchingIngredients(ingredients, [
    /\bmeat and bone meal\b/,
    /\bmeat meal\b/,
    /\banimal digest\b/,
    /\banimal fat\b/,
    /\banimal by[- ]product/,
    /\bpoultry by[- ]product meal\b/,
    /\bmeat by[- ]products?\b/,
  ]);
}

function namedProteinFirst(ingredients: readonly string[]): string | null {
  const first = ingredients[0];
  if (!first) return null;
  return NAMED_PROTEIN.test(first.toLowerCase()) ? first : null;
}

function grainFree(ingredients: readonly string[]): boolean {
  return !ingredients.some((item) => GRAINS.test(item.toLowerCase()));
}

function legumeSplit(ingredients: readonly string[]): string[] {
  const top = firstIngredients(ingredients, 10);
  return top.filter((item) => LEGUMES.test(item.toLowerCase()));
}

function verdictFrom(redCount: number, cautionCount: number): { verdict: Verdict; verdictLabel: string } {
  if (redCount > 0) return { verdict: "red", verdictLabel: "Red Flags Found" };
  if (cautionCount > 0) return { verdict: "yellow", verdictLabel: "Use With Caution" };
  return { verdict: "green", verdictLabel: "Strong Match" };
}

export function analyzeLabel(input: AnalyzeInput): AnalysisResult {
  const ingredients = parseIngredients(input.ingredientsText);
  const aafco = checkAafco([input.aafcoText, input.ingredientsText].filter(Boolean).join(" "));
  const kind = detectKind(input.ingredientsText, input.aafcoText, input.kind);
  const lifeStage = input.lifeStage ?? "adult";
  const sensitivities = input.sensitivities ?? [];

  const redFlags: AnalysisFlag[] = [];
  const cautionFlags: AnalysisFlag[] = [];
  const positiveSignals: AnalysisFlag[] = [];

  for (const rule of SAFETY_RULES) {
    const matched = findMatchingIngredients(ingredients, rule.patterns);
    if (matched.length === 0) continue;
    if (rule.id === "added-sugar" && kind === "food" && !matched.some((item) => /syrup|sorbitol|sugar/i.test(item))) {
      continue;
    }
    redFlags.push(flag(rule.id, "red", rule.title, rule.detail, matched, rule.source));
  }

  for (const hit of matchSensitivities(ingredients, sensitivities)) {
    cautionFlags.push(
      flag(
        `sensitivity-${hit.id}`,
        "caution",
        `Matches “${hit.label}”`,
        `You marked ${hit.label} as a sensitivity for your Golden. The label lists: ${hit.matched.join(", ")}. This is a match against the ingredient list, not a diagnosis.`,
        hit.matched,
      ),
    );
  }

  const unnamed = unnamedByproducts(ingredients);
  if (unnamed.length > 0) {
    cautionFlags.push(
      flag(
        "unnamed-byproducts",
        "caution",
        "Unnamed meat or animal ingredients",
        "The label uses a generic meat or animal term such as meat and bone meal, animal digest, animal fat, or poultry by-product meal. The species is not named on those lines.",
        unnamed,
        sources.aafcoLabels,
      ),
    );
  }

  const legumes = legumeSplit(ingredients);
  const isGrainFree = grainFree(ingredients);
  if (legumes.length >= 2 || (isGrainFree && legumes.length >= 1 && kind === "food")) {
    cautionFlags.push(
      flag(
        "legume-split",
        "caution",
        "Peas, lentils, or other legumes high on the list",
        "Peas, lentils, chickpeas, or other legumes appear among the heavier ingredients, and this food looks grain-free or splits legumes across several lines. The FDA has discussed a possible link between certain diets and canine dilated cardiomyopathy and has also said the reports do not by themselves prove cause. Talk with your veterinarian before choosing a grain-free or legume-heavy food.",
        legumes,
        sources.fdaDcm,
      ),
    );
  } else if (sensitivities.includes("grain-free") && (isGrainFree || legumes.length > 0)) {
    cautionFlags.push(
      flag(
        "sensitivity-grain-free",
        "caution",
        "Grain-free or legume ingredients",
        "You asked to watch grain-free or legume-heavy formulas. This label matches that watch list.",
        legumes.length > 0 ? legumes : ["grain-free pattern"],
        sources.fdaDcmQa,
      ),
    );
  }

  if (kind === "treat") {
    const sweet = findMatchingIngredients(ingredients, [/\bsugar\b/, /\bmolasses\b/, /\bhoney\b/, /\bsyrup\b/, /\bglycerin\b/]);
    if (sweet.length > 0) {
      cautionFlags.push(
        flag(
          "treat-sugar",
          "caution",
          "Sweetened treat",
          "This treat lists sugar, molasses, honey, syrup, or glycerin. WSAVA advises keeping treats to a small share of daily calories. Goldens are often weight-prone, so treat calories belong in the day’s total.",
          sweet,
          sources.wsavaTreats,
        ),
      );
    }
    cautionFlags.push(
      flag(
        "treat-calories",
        "caution",
        "Treat, not a complete meal",
        "Treats are for intermittent feeding. Count them toward the day’s calories and keep meals measured.",
        [],
        sources.wsavaTreats,
      ),
    );
  }

  const protein = namedProteinFirst(ingredients);
  if (protein) {
    positiveSignals.push(
      flag(
        "named-protein-first",
        "positive",
        "Named protein first",
        `The first ingredient is a named protein: ${protein}.`,
        [protein],
        sources.aafcoLabels,
      ),
    );
  }

  const omega = findMatchingIngredients(ingredients, [
    /\bsalmon oil\b/,
    /\bfish oil\b/,
    /\bflaxseed\b/,
    /\bflax seed\b/,
    /\bomega[- ]?3\b/,
    /\bdha\b/,
    /\bepa\b/,
    /\bmarine microalgae\b/,
    /\bmenhaden\b/,
    /\bpollock oil\b/,
    /\bherring oil\b/,
  ]);
  if (omega.length > 0) {
    positiveSignals.push(
      flag(
        "omega-3",
        "positive",
        "Coat and skin fats listed",
        "The label lists an omega-3 source such as fish oil, salmon oil, flaxseed, or marine algae.",
        omega,
      ),
    );
  }

  const joints = findMatchingIngredients(ingredients, [/\bglucosamine\b/, /\bchondroitin\b/, /\bgreen[- ]lipped mussel\b/]);
  if (joints.length > 0) {
    positiveSignals.push(
      flag(
        "joint-support",
        "positive",
        "Joint ingredients listed",
        "The label lists glucosamine, chondroitin, or green-lipped mussel. Amounts still belong in a conversation with your vet.",
        joints,
      ),
    );
  }

  const wholesomeGrains = findMatchingIngredients(ingredients, [
    /\bbrown rice\b/,
    /\boatmeal\b/,
    /\boats\b/,
    /\bbarley\b/,
    /\bwhole grain\b/,
  ]);
  if (wholesomeGrains.length > 0) {
    positiveSignals.push(
      flag(
        "named-grains",
        "positive",
        "Named grains or fiber sources",
        "The label lists named grains such as brown rice, oatmeal, or barley.",
        wholesomeGrains,
      ),
    );
  }

  if (lifeStage === "puppy") {
    if (kind === "treat") {
      cautionFlags.push(
        flag(
          "puppy-treat",
          "caution",
          "Puppy treat calories",
          "A Golden puppy still needs a complete growth diet. Treats should stay a small part of the day.",
          [],
          sources.akcLargeBreedFood,
        ),
      );
    } else if (aafco.present && !aafco.largeBreedGrowth && !/growth|all life stages/i.test(aafco.lifeStageText ?? aafco.statement ?? "")) {
      cautionFlags.push(
        flag(
          "puppy-maintenance",
          "caution",
          "Not labeled for growth",
          "Puppy is selected, and the AAFCO wording found here does not mention growth. Goldens are a large breed; ask your vet whether this food is appropriate for a growing puppy.",
          aafco.statement ? [aafco.statement] : [],
          sources.akcLargeBreedFood,
        ),
      );
    } else if (aafco.present && !aafco.largeBreedGrowth) {
      cautionFlags.push(
        flag(
          "puppy-large-breed",
          "caution",
          "Large-breed puppy calcium and growth",
          "Puppy is selected. The AAFCO wording found here does not specifically include growth of large-size dogs. AKC large-breed guidance says growing large-breed puppies need a diet formulated for that growth pattern. Ask your veterinarian.",
          aafco.statement ? [aafco.statement] : [],
          sources.akcLargeBreedFood,
        ),
      );
    } else if (!aafco.present && kind === "food") {
      cautionFlags.push(
        flag(
          "puppy-no-aafco",
          "caution",
          "No AAFCO growth statement found",
          "Puppy is selected, and no AAFCO adequacy statement was found in the pasted text. Check the bag for growth or large-breed growth wording and confirm with your vet.",
          [],
          sources.aafcoLabels,
        ),
      );
    } else if (aafco.largeBreedGrowth) {
      positiveSignals.push(
        flag(
          "puppy-large-breed-ok",
          "positive",
          "Large-breed growth wording found",
          "The AAFCO statement includes growth of large-size dogs, which is the usual label wording for large-breed puppy suitability.",
          aafco.statement ? [aafco.statement] : [],
          sources.aafcoLabels,
        ),
      );
    }
  }

  if (lifeStage === "senior" && kind === "food" && aafco.present && /growth of large|puppy/i.test(aafco.statement ?? "")) {
    cautionFlags.push(
      flag(
        "senior-growth-food",
        "info",
        "Growth formula on a senior selection",
        "Senior is selected, and the adequacy statement mentions growth. A growth diet is usually meant for puppies. Ask your vet before using it for an older Golden.",
        aafco.statement ? [aafco.statement] : [],
        sources.akcLargeBreedFood,
      ),
    );
  }

  const { verdict, verdictLabel } = verdictFrom(redFlags.length, cautionFlags.filter((item) => item.severity !== "info").length);

  let score = 78;
  score -= redFlags.length * 18;
  score -= cautionFlags.filter((item) => item.severity === "caution").length * 7;
  score += positiveSignals.length * 4;
  if (protein) score += 4;
  score = Math.max(0, Math.min(100, score));

  const askVet: string[] = [];
  if (redFlags.length > 0) {
    askVet.push("Ask your vet about the red-flag ingredients on this label before feeding it.");
  }
  if (cautionFlags.some((item) => item.id.startsWith("sensitivity-"))) {
    askVet.push("Ask whether a food trial or a different protein is appropriate for your Golden’s sensitivities.");
  }
  if (cautionFlags.some((item) => item.id === "legume-split")) {
    askVet.push("Ask your vet how the FDA’s diet and DCM discussion applies to this recipe.");
  }
  if (lifeStage === "puppy") {
    askVet.push("Ask whether this food is appropriate for a large-breed Golden puppy, including calcium and calorie density.");
  }
  if (kind === "treat") {
    askVet.push("Ask how many treat calories fit in your Golden’s daily total.");
  }
  if (askVet.length === 0) {
    askVet.push("Ask your vet whether this label fits your Golden’s age, weight, and health history.");
  }

  return {
    verdict,
    verdictLabel,
    score,
    productName: input.productName?.trim() || "Unnamed product",
    brand: input.brand?.trim() || "",
    kind,
    ingredients,
    redFlags,
    cautionFlags,
    positiveSignals,
    aafco,
    askVet,
    disclaimer: DISCLAIMER,
  };
}

export function shareSummary(result: AnalysisResult): string {
  const lines = [
    `Golden Chronicle Label Check: ${result.productName}`,
    result.brand ? `Brand: ${result.brand}` : "",
    `Verdict: ${result.verdictLabel} (${result.score}/100)`,
    result.redFlags.length ? `Red flags: ${result.redFlags.map((item) => item.title).join("; ")}` : "Red flags: none listed",
    result.cautionFlags.length ? `Caution: ${result.cautionFlags.map((item) => item.title).join("; ")}` : "",
    DISCLAIMER,
    "https://www.goldenchronicle.com/label-check",
  ];
  return lines.filter(Boolean).join("\n");
}
