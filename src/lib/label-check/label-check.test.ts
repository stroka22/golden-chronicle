import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { checkAafco } from "./aafco";
import { barcodeLookupKeys, normalizeBarcode } from "./barcode";
import { catalogByBarcode, catalogById, catalogProducts, samplePresets, searchCatalog } from "./catalog";
import { parseIngredients, splitIngredientList } from "./parse";
import { analyzeLabel, shareSummary } from "./score";
import { matchSensitivity, matchSensitivities } from "./sensitivities";

describe("ingredient parser", () => {
  it("splits on commas outside parentheses and keeps vitamin lists together", () => {
    const items = splitIngredientList(
      "Chicken, rice, vitamins [Vitamin E supplement, niacin (Vitamin B-3), Vitamin A supplement], salt.",
    );
    assert.deepEqual(items, [
      "Chicken",
      "rice",
      "vitamins [Vitamin E supplement, niacin (Vitamin B-3), Vitamin A supplement]",
      "salt.",
    ]);
  });

  it("strips an Ingredients heading and trailing periods", () => {
    const items = parseIngredients("Ingredients: Deboned Chicken, Chicken Meal, Brown Rice.");
    assert.deepEqual(items, ["Deboned Chicken", "Chicken Meal", "Brown Rice"]);
  });

  it("returns an empty list for blank text", () => {
    assert.deepEqual(parseIngredients("   "), []);
  });
});

describe("sensitivity matcher", () => {
  const ingredients = parseIngredients(
    "Chicken, chicken meal, brown rice, oatmeal, peas, soybean meal, milk, wheat flour, beef fat.",
  );

  it("matches chicken and poultry terms", () => {
    assert.ok(matchSensitivity(ingredients, "chicken").some((item) => /chicken/i.test(item)));
  });

  it("matches dairy, wheat, soy, and beef independently", () => {
    assert.ok(matchSensitivity(ingredients, "dairy").includes("milk"));
    assert.ok(matchSensitivity(ingredients, "wheat").includes("wheat flour"));
    assert.ok(matchSensitivity(ingredients, "soy").includes("soybean meal"));
    assert.ok(matchSensitivity(ingredients, "beef").includes("beef fat"));
  });

  it("does not treat pearled barley as a pea", () => {
    const barley = parseIngredients("Chicken, cracked pearled barley, brown rice.");
    assert.deepEqual(matchSensitivity(barley, "grain-free"), []);
  });

  it("returns only selected chips that actually match", () => {
    const hits = matchSensitivities(ingredients, ["chicken", "dairy", "grain-free"]);
    assert.deepEqual(
      hits.map((hit) => hit.id),
      ["chicken", "dairy", "grain-free"],
    );
  });
});

describe("AAFCO checker", () => {
  it("detects nutrient-profile wording and large-breed growth", () => {
    const finding = checkAafco(
      "GOLDEN RETRIEVER Puppy is formulated to meet the nutritional levels established by the AAFCO Dog Food Nutrient Profiles for growth including growth of large size dogs (70 lb. or more as an adult).",
    );
    assert.equal(finding.present, true);
    assert.equal(finding.method, "nutrient-profiles");
    assert.equal(finding.largeBreedGrowth, true);
  });

  it("detects feeding-trial wording", () => {
    const finding = checkAafco(
      "Animal feeding tests using AAFCO procedures substantiate that this food provides complete and balanced nutrition for maintenance of adult dogs.",
    );
    assert.equal(finding.present, true);
    assert.equal(finding.method, "feeding-trial");
    assert.equal(finding.largeBreedGrowth, false);
  });

  it("detects intermittent treat wording without inventing an AAFCO profile", () => {
    const finding = checkAafco("This product is intended for intermittent or supplemental feeding only.");
    assert.equal(finding.present, false);
    assert.equal(finding.intermittentOnly, true);
  });

  it("reports missing wording", () => {
    const finding = checkAafco("Chicken, rice, salt.");
    assert.equal(finding.present, false);
    assert.match(finding.notes[0] ?? "", /No AAFCO/);
  });
});

describe("scoring engine", () => {
  it("marks xylitol as a red flag", () => {
    const result = analyzeLabel({ ingredientsText: "Chicken, rice, xylitol, salt." });
    assert.equal(result.verdict, "red");
    assert.equal(result.verdictLabel, "Red Flags Found");
    assert.ok(result.redFlags.some((flag) => flag.id === "xylitol"));
  });

  it("marks grapes, onion, garlic, macadamia, and propylene glycol", () => {
    const result = analyzeLabel({
      ingredientsText: "Beef, raisins, onion powder, garlic oil, macadamia nuts, propylene glycol.",
    });
    const ids = result.redFlags.map((flag) => flag.id);
    assert.ok(ids.includes("grapes"));
    assert.ok(ids.includes("allium"));
    assert.ok(ids.includes("macadamia"));
    assert.ok(ids.includes("propylene-glycol"));
  });

  it("marks artificial dyes and BHA", () => {
    const result = analyzeLabel({ ingredientsText: "Pork, sugar, Red 40, Yellow 5, BHA." , kind: "treat" });
    assert.ok(result.redFlags.some((flag) => flag.id === "dyes"));
    assert.ok(result.redFlags.some((flag) => flag.id === "bha-bht"));
    assert.ok(result.redFlags.some((flag) => flag.id === "added-sugar"));
  });

  it("personalizes chicken sensitivity without changing the ingredient facts", () => {
    const text = "Chicken, rice, flaxseed.";
    const plain = analyzeLabel({ ingredientsText: text, sensitivities: [] });
    const sensitive = analyzeLabel({ ingredientsText: text, sensitivities: ["chicken"] });
    assert.equal(plain.cautionFlags.some((flag) => flag.id === "sensitivity-chicken"), false);
    assert.equal(sensitive.cautionFlags.some((flag) => flag.id === "sensitivity-chicken"), true);
    assert.equal(sensitive.verdict, "yellow");
  });

  it("flags unnamed meat and bone meal", () => {
    const result = analyzeLabel({ ingredientsText: "Ground whole wheat, meat and bone meal, salt.", kind: "treat" });
    assert.ok(result.cautionFlags.some((flag) => flag.id === "unnamed-byproducts"));
  });

  it("notes legume splitting on a grain-free salmon food", () => {
    const product = catalogById("taste-of-the-wild-pacific-stream");
    assert.ok(product);
    const result = analyzeLabel({
      ingredientsText: product.ingredients,
      aafcoText: product.aafco,
      productName: product.name,
      brand: product.brand,
      kind: product.kind,
    });
    assert.ok(result.cautionFlags.some((flag) => flag.id === "legume-split"));
    assert.ok(result.positiveSignals.some((flag) => flag.id === "named-protein-first"));
    assert.equal(result.verdict, "yellow");
  });

  it("scores Fromm Gold Adult as a strong match for an adult with no chips selected", () => {
    const product = catalogById("fromm-gold-adult");
    assert.ok(product);
    const result = analyzeLabel({
      ingredientsText: product.ingredients,
      aafcoText: product.aafco,
      productName: product.name,
      brand: product.brand,
      kind: "food",
      lifeStage: "adult",
    });
    assert.equal(result.verdict, "green");
    assert.equal(result.verdictLabel, "Strong Match");
    assert.ok(result.positiveSignals.some((flag) => flag.id === "omega-3"));
    assert.ok(result.positiveSignals.some((flag) => flag.id === "named-grains"));
  });

  it("highlights large-breed growth wording when Puppy is selected", () => {
    const product = catalogById("royal-canin-golden-puppy");
    assert.ok(product);
    const result = analyzeLabel({
      ingredientsText: product.ingredients,
      aafcoText: product.aafco,
      kind: "food",
      lifeStage: "puppy",
    });
    assert.equal(result.aafco.largeBreedGrowth, true);
    assert.ok(result.positiveSignals.some((flag) => flag.id === "puppy-large-breed-ok"));
  });

  it("asks about large-breed growth when Puppy is selected and the statement is adult maintenance", () => {
    const product = catalogById("hills-adult-large-breed");
    assert.ok(product);
    const result = analyzeLabel({
      ingredientsText: product.ingredients,
      aafcoText: product.aafco,
      kind: "food",
      lifeStage: "puppy",
    });
    assert.ok(result.cautionFlags.some((flag) => flag.id === "puppy-maintenance"));
  });

  it("always includes the educational disclaimer", () => {
    const result = analyzeLabel({ ingredientsText: "Chicken, rice." });
    assert.equal(result.disclaimer, "Educational only, not veterinary advice.");
    assert.match(shareSummary(result), /Educational only, not veterinary advice/);
  });
});

describe("catalog", () => {
  it("holds about 25 to 35 popular foods and treats with ingredient lists", () => {
    assert.ok(catalogProducts.length >= 25 && catalogProducts.length <= 35);
    for (const product of catalogProducts) {
      assert.ok(product.ingredients.length > 20, product.id);
      assert.ok(product.sourceUrl.startsWith("https://"), product.id);
    }
  });

  it("finds a product by barcode aliases", () => {
    const product = catalogByBarcode("079100514106");
    assert.equal(product?.id, "milk-bone-original");
    assert.equal(catalogByBarcode("0038100496218")?.id, "beggin-strips-bacon");
  });

  it("searches by brand or recipe name", () => {
    const hits = searchCatalog("fromm gold");
    assert.ok(hits.some((product) => product.id === "fromm-gold-adult"));
  });

  it("wires every sample preset to a catalog product", () => {
    assert.equal(samplePresets.length, 4);
    for (const sample of samplePresets) {
      assert.ok(catalogById(sample.productId), sample.id);
    }
  });
});

describe("barcode helpers", () => {
  it("keeps digits and rejects short codes", () => {
    assert.equal(normalizeBarcode("0 03810 049621 8"), "0038100496218");
    assert.equal(normalizeBarcode("123"), null);
  });

  it("aliases UPC-A and EAN-13", () => {
    assert.deepEqual(barcodeLookupKeys("038100496218").sort(), ["0038100496218", "038100496218"].sort());
  });
});
