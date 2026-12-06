"use client";

import { useState } from "react";
import { inputClass, labelClass } from "@/components/ui";
import { dailyCalories, formatRange, fromKg, lifeStages, toKg, type LifeStageId, type WeightUnit } from "@/lib/tools/calculations";
import { foodPortions } from "@/lib/tools/feeding";
import { panelClass } from "./tool-page";

export function FeedingCalculator() {
  const [weight, setWeight] = useState("");
  const [unit, setUnit] = useState<WeightUnit>("kg");
  const [stageId, setStageId] = useState<LifeStageId>("neutered");
  const [density, setDensity] = useState("");
  const [densityUnit, setDensityUnit] = useState<"cup" | "kg">("cup");
  const [cupWeight, setCupWeight] = useState("");
  const [meals, setMeals] = useState<2 | 3>(2);
  const kg = toKg(Number(weight), unit);
  const weightValid = weight.trim() !== "" && Number.isFinite(kg) && kg > 0 && kg <= 120;
  const densityValid = density.trim() !== "" && Number.isFinite(Number(density)) && Number(density) >= 0.001;
  const cupValid = cupWeight.trim() !== "" && Number.isFinite(Number(cupWeight)) && Number(cupWeight) >= 0.001;
  const result = weightValid ? dailyCalories(kg, stageId) : null;
  const stage = lifeStages.find((item) => item.id === stageId)!;
  const portions = result && densityValid ? foodPortions(result, Number(density), densityUnit, meals, cupValid ? Number(cupWeight) : undefined) : null;

  function changeUnit(next: WeightUnit) {
    if (weight !== "" && Number.isFinite(Number(weight))) setWeight(String(Number(fromKg(kg, next).toFixed(6))));
    setUnit(next);
  }

  return <section className={panelClass} aria-labelledby="feeding-inputs">
    <h2 id="feeding-inputs" className="text-2xl">Estimate a starting range</h2>
    <div className="mt-5 grid gap-5 sm:grid-cols-2">
      <label className={labelClass}>{stageId === "weight-loss" ? "Ideal weight, provided by your vet" : "Dog’s current weight"}
        <input className={inputClass} type="number" inputMode="decimal" min="0.001" step="any" value={weight} onChange={(event) => setWeight(event.target.value)} aria-describedby="feeding-weight-help" />
      </label>
      <label className={labelClass}>Weight unit
        <select className={inputClass} value={unit} onChange={(event) => changeUnit(event.target.value as WeightUnit)}>
          <option value="kg">Kilograms (kg)</option><option value="lb">Pounds (lb)</option>
        </select>
      </label>
      <p id="feeding-weight-help" className="text-sm leading-6 sm:col-span-2">Use a positive weight, up to this tool’s input limit of 120 kg (264.55 lb). This limit is not a healthy-weight recommendation.</p>
      <label className={`${labelClass} sm:col-span-2`}>AAHA canine life stage
        <select className={inputClass} value={stageId} onChange={(event) => setStageId(event.target.value as LifeStageId)}>
          {lifeStages.map((stage) => <option key={stage.id} value={stage.id}>{stage.label} · ×{formatRange(stage.low, stage.high, 1)}</option>)}
        </select>
      </label>
    </div>
    {weight !== "" && !weightValid ? <p role="alert" className="mt-3 text-sm text-[#7a3030]">Enter a valid positive weight within the input limit.</p> : null}
    {stageId === "weight-loss" ? <p className="mt-4 rounded-xl bg-[#f6e8c9] p-4 text-sm leading-6"><strong>Use ideal weight, not current weight.</strong> Ask your vet for the ideal weight and a supervised weight-loss plan before using this estimate.</p> : null}
    <p className="mt-4 text-sm leading-7">Pregnancy and nursing are intentionally not calculated here. Ask your vet about gestation or lactation. Working-dog estimates also need individual review.</p>

    <div className="mt-6 rounded-xl bg-[#143047] p-5 text-[#fcf7ee]" aria-live="polite" aria-atomic="true">
      {result ? <>
        <h3 className="text-xl">Estimated daily energy</h3>
        <p className="mt-2 text-3xl font-semibold">{formatRange(result.low, result.high, 1)} <span className="text-base">kcal/day</span></p>
        <p className="mt-3 text-sm leading-7">RER {result.rer.toFixed(1)} kcal/day × {formatRange(stage.low, stage.high, 1)} ({stage.label.toLowerCase()}).</p>
        <p className="mt-2 text-sm leading-6">A starting estimate, not a prescribed ration. AAHA calls the factors general guidelines; adjust with your vet by monitoring body weight and body condition score.</p>
      </> : <p>Enter a weight to see an estimate. No food or weight defaults are assumed.</p>}
    </div>

    <fieldset className="mt-7 border-t border-[#e4d3b0] pt-5">
      <legend className="px-1 font-serif text-2xl">Optional: use your food label</legend>
      <p id="food-label-help" className="mb-4 text-sm leading-7">Type the calorie content from your own bag or can. Do not mix the cup and kilogram values. Nothing is prefilled. The input minimum for food-label values is 0.001.</p>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClass}>Food energy (kcal per {densityUnit})
          <input className={inputClass} type="number" inputMode="decimal" min="0.001" step="any" value={density} onChange={(event) => setDensity(event.target.value)} aria-describedby="food-label-help" />
        </label>
        <label className={labelClass}>Label reports calories per
          <select className={inputClass} value={densityUnit} onChange={(event) => { setDensityUnit(event.target.value as "cup" | "kg"); setDensity(""); setCupWeight(""); }}>
            <option value="cup">Cup</option><option value="kg">Kilogram (kg)</option>
          </select>
        </label>
        {densityUnit === "kg" ? <label className={labelClass}>Grams per cup (optional, from the bag)
          <input className={inputClass} type="number" inputMode="decimal" min="0.001" step="any" value={cupWeight} onChange={(event) => setCupWeight(event.target.value)} aria-describedby="cup-weight-help" />
          <span id="cup-weight-help" className="font-normal leading-6">Kcal/kg alone gives grams, not cups. Add the bag’s grams/cup to calculate cups too; no cup weight is assumed.</span>
        </label> : null}
        <label className={labelClass}>Equal-meal arithmetic
          <select className={inputClass} value={meals} onChange={(event) => setMeals(Number(event.target.value) as 2 | 3)}>
            <option value="2">Divide into 2 equal meals</option><option value="3">Divide into 3 equal meals</option>
          </select>
        </label>
      </div>
      {(density !== "" && !densityValid) || (densityUnit === "kg" && cupWeight !== "" && !cupValid) ? <p role="alert" className="mt-3 text-sm text-[#7a3030]">Enter food-label values of at least 0.001.</p> : null}
      <div className="mt-5 rounded-xl border border-[#e4d3b0] bg-[#fcf7ee] p-4" aria-live="polite" aria-atomic="true">
        {portions ? <>
          <h3 className="text-xl">Food-label calculation</h3>
          {portions.cups ? <p className="mt-2 font-semibold">{formatRange(portions.cups.low, portions.cups.high, 2)} cups/day; {formatRange(portions.cupsPerMeal!.low, portions.cupsPerMeal!.high, 2)} cups per meal at {meals} meals.</p> : null}
          {portions.grams ? <p className="mt-2 font-semibold">{formatRange(portions.grams.low, portions.grams.high, 1)} g/day; {formatRange(portions.gramsPerMeal!.low, portions.gramsPerMeal!.high, 1)} g per meal at {meals} meals.</p> : null}
          <p className="mt-2 text-sm leading-6">This assigns the full calorie estimate to this food. Discuss treats, chews, and other extras with your vet when agreeing the actual ration. Dividing by {meals} is arithmetic only, not a meal-frequency recommendation.</p>
        </> : <p className="text-sm leading-6">A valid weight and food-label calorie value are needed for portions. Your vet can help you choose the food and feeding schedule.</p>}
      </div>
    </fieldset>
    <p className="mt-5 text-sm text-[var(--gc-brown-soft)]">Inputs are not saved or sent by this calculator.</p>
  </section>;
}
