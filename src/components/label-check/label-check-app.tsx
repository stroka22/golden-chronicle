"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { BarcodeScanner } from "@/components/label-check/barcode-scanner";
import { buttonClass, inputClass, labelClass } from "@/components/ui";
import { independentAlternatives } from "@/lib/label-check/alternatives";
import { catalogById, catalogProducts, samplePresets, searchCatalog } from "@/lib/label-check/catalog";
import { readHistory, rememberScan, type HistoryEntry } from "@/lib/label-check/history";
import { readLabelPhoto } from "@/lib/label-check/ocr-client";
import { analyzeLabel, shareSummary } from "@/lib/label-check/score";
import { SENSITIVITY_OPTIONS } from "@/lib/label-check/sensitivities";
import { DISCLAIMER } from "@/lib/label-check/sources";
import type { AnalysisResult, LifeStage, ProductKind, SensitivityId } from "@/lib/label-check/types";

type Mode = "scan" | "photo" | "paste";

type RecallState = {
  available: boolean;
  hits: { recallNumber: string; product: string; reason: string; status: string; date: string; classification: string }[];
  note: string;
};

const panelClass = "rounded-2xl border border-[var(--gc-line)] bg-white/75 p-5 sm:p-7";

const verdictTone: Record<AnalysisResult["verdict"], string> = {
  green: "border-[#1f3d2e] bg-[#e7f0ea] text-[#1f3d2e]",
  yellow: "border-[#9a6b22] bg-[#f6e8c9] text-[#3b2a1a]",
  red: "border-[#8c1c3a] bg-[#f8e8ec] text-[#8c1c3a]",
};

export function LabelCheckApp() {
  const [mode, setMode] = useState<Mode>("paste");
  const [lifeStage, setLifeStage] = useState<LifeStage>("adult");
  const [sensitivities, setSensitivities] = useState<SensitivityId[]>([]);
  const [barcode, setBarcode] = useState("");
  const [query, setQuery] = useState("");
  const [productName, setProductName] = useState("");
  const [brand, setBrand] = useState("");
  const [kind, setKind] = useState<ProductKind>("food");
  const [ingredientsText, setIngredientsText] = useState("");
  const [aafcoText, setAafcoText] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [recalls, setRecalls] = useState<RecallState | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [shareNote, setShareNote] = useState<string | null>(null);

  useEffect(() => {
    setHistory(readHistory(window.localStorage));
  }, []);

  const searchHits = useMemo(() => searchCatalog(query), [query]);

  const applyProduct = useCallback(
    (product: { name: string; brand: string; kind: ProductKind; ingredients: string; aafco?: string }) => {
      setProductName(product.name);
      setBrand(product.brand);
      setKind(product.kind);
      setIngredientsText(product.ingredients);
      setAafcoText(product.aafco ?? "");
      setStatus(`Loaded ${product.brand} ${product.name}. Check the ingredient list, then analyze.`);
    },
    [],
  );

  const lookupBarcode = useCallback(
    async (code: string) => {
      const trimmed = code.trim();
      if (!trimmed) {
        setStatus("Enter a barcode first.");
        return;
      }
      setBusy(true);
      setStatus("Looking up that barcode…");
      try {
        const response = await fetch(`/api/label-check/barcode?code=${encodeURIComponent(trimmed)}`);
        const data = (await response.json()) as {
          ok: boolean;
          error?: string;
          product?: { name: string; brand: string; kind: ProductKind; ingredients: string; aafco?: string };
        };
        if (!data.ok || !data.product?.ingredients) {
          setStatus(data.error ?? "No ingredient list was found for that barcode.");
          if (data.product) applyProduct({ ...data.product, ingredients: data.product.ingredients || "" });
          return;
        }
        applyProduct(data.product);
      } catch {
        setStatus("The barcode lookup failed. Paste the ingredient list instead.");
      } finally {
        setBusy(false);
      }
    },
    [applyProduct],
  );

  async function onPhoto(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setStatus("Reading the label photo…");
    try {
      const form = new FormData();
      form.set("image", file);
      const response = await fetch("/api/label-check/ocr", { method: "POST", body: form });
      const data = (await response.json()) as { ok: boolean; text?: string; fallback?: string; error?: string };
      if (data.ok && data.text) {
        setIngredientsText(data.text);
        setStatus("Extracted text is in the ingredient box. Edit anything the photo misread, then analyze.");
        return;
      }
      const text = await readLabelPhoto(file);
      if (!text) {
        setStatus(data.error ?? "No text was found in that photo. Paste the ingredients instead.");
        return;
      }
      setIngredientsText(text);
      setStatus("On-device OCR filled the ingredient box. Edit anything it misread, then analyze.");
    } catch {
      try {
        const text = await readLabelPhoto(file);
        setIngredientsText(text);
        setStatus("On-device OCR filled the ingredient box. Edit anything it misread, then analyze.");
      } catch {
        setStatus("The photo could not be read. Paste the ingredient list instead.");
      }
    } finally {
      setBusy(false);
    }
  }

  async function analyze() {
    if (!ingredientsText.trim()) {
      setStatus("Paste or load an ingredient list first.");
      return;
    }
    const next = analyzeLabel({
      ingredientsText,
      aafcoText,
      productName: productName || "Pasted label",
      brand,
      kind,
      lifeStage,
      sensitivities,
    });
    setResult(next);
    setShareNote(null);
    setHistory(rememberScan(window.localStorage, next, { ingredientsText, lifeStage, sensitivities }));
    setStatus(null);
    if (brand.trim()) {
      try {
        const response = await fetch(`/api/label-check/recalls?brand=${encodeURIComponent(brand.trim())}`);
        const data = (await response.json()) as RecallState;
        setRecalls(data);
      } catch {
        setRecalls({ available: false, hits: [], note: "The FDA recall lookup is unavailable right now. The label check still stands." });
      }
    } else {
      setRecalls({ available: true, hits: [], note: "Add a brand name to check FDA enforcement reports." });
    }
    requestAnimationFrame(() => document.getElementById("label-check-result")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  async function shareResult() {
    if (!result) return;
    const text = shareSummary(result);
    try {
      if (navigator.share) {
        await navigator.share({ title: "Golden Chronicle Label Check", text });
        setShareNote("Shared.");
        return;
      }
    } catch {
      // Fall through to clipboard.
    }
    try {
      await navigator.clipboard.writeText(text);
      setShareNote("Result copied.");
    } catch {
      setShareNote("Copy failed. Select the summary and copy it yourself.");
    }
  }

  function toggleSensitivity(id: SensitivityId) {
    setSensitivities((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  return (
    <div className="space-y-8">
      <p className="rounded-xl border-l-4 border-[#9a6b22] bg-[#f6e8c9] p-4 text-sm leading-6">
        <strong>{DISCLAIMER}</strong> This tool reads label facts. It does not diagnose a condition or replace your veterinarian.
      </p>

      <section className={panelClass} aria-labelledby="golden-profile-heading">
        <h2 id="golden-profile-heading" className="text-2xl">
          My Golden
        </h2>
        <fieldset className="mt-4">
          <legend className="text-sm font-semibold">Life stage</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {(["puppy", "adult", "senior"] as const).map((stage) => (
              <button
                key={stage}
                type="button"
                aria-pressed={lifeStage === stage}
                onClick={() => setLifeStage(stage)}
                className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold capitalize ${
                  lifeStage === stage ? "border-[var(--gc-gold)] bg-[var(--gc-gold)] text-[var(--gc-brown-deep)]" : "border-[var(--gc-line)] bg-white/80"
                }`}
              >
                {stage}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="mt-5">
          <legend className="text-sm font-semibold">My Golden’s sensitivities</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {SENSITIVITY_OPTIONS.map((option) => {
              const on = sensitivities.includes(option.id);
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleSensitivity(option.id)}
                  className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold ${
                    on ? "border-[#8c1c3a] bg-[#8c1c3a] text-[#fcf7ee]" : "border-[var(--gc-line)] bg-white/80"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </fieldset>
      </section>

      <section className={panelClass} aria-labelledby="check-heading">
        <h2 id="check-heading" className="text-2xl">
          Check a label
        </h2>
        <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Ways to check a product">
          {(
            [
              ["scan", "Scan barcode"],
              ["photo", "Snap the label"],
              ["paste", "Paste or try a sample"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={mode === id}
              onClick={() => setMode(id)}
              className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold ${
                mode === id ? "border-[var(--gc-accent)] bg-[var(--gc-accent)] text-[var(--gc-surface)]" : "border-[var(--gc-line)] bg-white/80"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {mode === "scan" ? (
          <div className="mt-5 space-y-4">
            <BarcodeScanner onDetect={(code) => { setBarcode(code); void lookupBarcode(code); }} />
            <label className={labelClass}>
              Or type the UPC / EAN
              <input className={inputClass} inputMode="numeric" value={barcode} onChange={(event) => setBarcode(event.target.value)} />
            </label>
            <button type="button" className={buttonClass} disabled={busy} onClick={() => void lookupBarcode(barcode)}>
              Look up barcode
            </button>
          </div>
        ) : null}

        {mode === "photo" ? (
          <div className="mt-5 space-y-4">
            <label className={labelClass}>
              Take or upload a photo of the ingredient panel
              <input
                className={inputClass}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={(event) => void onPhoto(event.target.files?.[0])}
              />
            </label>
            <p className="text-sm leading-6 text-[var(--gc-brown-soft)]">
              The extracted text lands in the ingredient box below so you can correct it before analyzing.
            </p>
          </div>
        ) : null}

        {mode === "paste" ? (
          <div className="mt-5 space-y-4">
            <div>
              <p className="text-sm font-semibold">Try a sample</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {samplePresets.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    className="rounded-2xl border border-[var(--gc-line)] bg-white/80 p-4 text-left hover:border-[var(--gc-gold)]"
                    onClick={() => {
                      const product = catalogById(sample.productId);
                      if (product) applyProduct(product);
                    }}
                  >
                    <span className="block font-semibold text-[var(--gc-accent)]">{sample.label}</span>
                    <span className="mt-1 block text-sm leading-6 text-[var(--gc-brown-soft)]">{sample.blurb}</span>
                  </button>
                ))}
              </div>
            </div>
            <label className={labelClass}>
              Search the popular catalog
              <input className={inputClass} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Pro Plan, Greenies, Fromm…" />
            </label>
            <ul className="grid gap-2">
              {(query ? searchHits : catalogProducts.slice(0, 6)).map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    className="flex min-h-11 w-full items-center justify-between rounded-xl border border-[var(--gc-line)] bg-white/80 px-3 text-left text-sm"
                    onClick={() => applyProduct(product)}
                  >
                    <span>
                      <span className="font-semibold">{product.brand}</span> {product.name}
                    </span>
                    <span className="text-[var(--gc-brown-soft)]">{product.kind}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-6 grid gap-4">
          <label className={labelClass}>
            Product name
            <input className={inputClass} value={productName} onChange={(event) => setProductName(event.target.value)} />
          </label>
          <label className={labelClass}>
            Brand
            <input className={inputClass} value={brand} onChange={(event) => setBrand(event.target.value)} />
          </label>
          <label className={labelClass}>
            Ingredients
            <textarea
              className={`${inputClass} min-h-40`}
              value={ingredientsText}
              onChange={(event) => setIngredientsText(event.target.value)}
              placeholder="Paste the ingredient list from the bag or treat package."
            />
          </label>
          <label className={labelClass}>
            AAFCO statement, if you have it
            <textarea
              className={`${inputClass} min-h-24`}
              value={aafcoText}
              onChange={(event) => setAafcoText(event.target.value)}
              placeholder="Optional. Paste the nutritional adequacy statement from the bag."
            />
          </label>
          <button type="button" className={`${buttonClass} w-full sm:w-auto`} disabled={busy} onClick={() => void analyze()}>
            Analyze this label
          </button>
          {status ? (
            <p role="status" className="text-sm leading-6 text-[var(--gc-brown-soft)]">
              {status}
            </p>
          ) : null}
        </div>
      </section>

      {result ? (
        <section id="label-check-result" className="space-y-4" aria-labelledby="result-heading">
          <div className={`rounded-2xl border-2 p-5 sm:p-7 ${verdictTone[result.verdict]}`}>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase">Verdict</p>
            <h2 id="result-heading" className="mt-2 font-serif text-3xl">
              {result.verdictLabel}
            </h2>
            <p className="mt-2 text-sm">
              {result.productName}
              {result.brand ? ` · ${result.brand}` : ""} · score {result.score}/100
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className={buttonClass} onClick={() => void shareResult()}>
                Share / Copy Result
              </button>
              {shareNote ? <p className="self-center text-sm">{shareNote}</p> : null}
            </div>
          </div>

          <FlagList title="Red flags / safety" flags={result.redFlags} empty="No red-flag ingredients from this checklist were found." />
          <FlagList title="Golden sensitivities and caution flags" flags={result.cautionFlags} empty="No caution flags from this checklist were found." />
          <FlagList title="Positive signals for Goldens" flags={result.positiveSignals} empty="No positive signals from this checklist were found." />

          <section className={panelClass}>
            <h3 className="text-2xl">AAFCO life-stage check</h3>
            {result.aafco.statement ? <p className="mt-3 text-sm leading-7">{result.aafco.statement}</p> : null}
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6">
              {result.aafco.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </section>

          <section className={panelClass}>
            <h3 className="text-2xl">Live FDA recall check</h3>
            <p className="mt-3 text-sm leading-7">{recalls?.note ?? "Checking FDA enforcement reports…"}</p>
            {recalls?.hits.length ? (
              <ul className="mt-3 space-y-3 text-sm leading-6">
                {recalls.hits.map((hit) => (
                  <li key={`${hit.recallNumber}-${hit.product}`} className="rounded-xl border border-[var(--gc-line)] bg-white/80 p-3">
                    <p className="font-semibold">{hit.product}</p>
                    <p>{hit.reason}</p>
                    <p className="text-[var(--gc-brown-soft)]">
                      {hit.classification} · {hit.status} · {hit.date}
                    </p>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>

          <section className={panelClass}>
            <h3 className="text-2xl">Ask your vet about…</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7">
              {result.askVet.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-semibold">{DISCLAIMER}</p>
          </section>

          <section className={panelClass}>
            <h3 className="text-2xl">Keep this with the rest of the record</h3>
            <p className="mt-3 text-sm leading-7">A free Chronicle to keep all your Golden&apos;s records and memories in one safe place.</p>
            <p className="mt-4">
              <Link href="/signup" className={`${buttonClass} no-underline`}>
                Create your Chronicle.
              </Link>
            </p>
          </section>

          <section className={panelClass}>
            <h3 className="text-2xl">Independent alternatives</h3>
            <p className="mt-3 text-sm leading-7">Ratings are strictly independent and never influenced by affiliate links.</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {independentAlternatives.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block rounded-2xl border border-[var(--gc-line)] bg-white/80 p-4 no-underline hover:border-[var(--gc-gold)]">
                    <span className="font-semibold text-[var(--gc-accent)]">{item.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-[var(--gc-brown-soft)]">{item.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </section>
      ) : null}

      {history.length > 0 ? (
        <section className={panelClass} aria-labelledby="history-heading">
          <h2 id="history-heading" className="text-2xl">
            Recent scans
          </h2>
          <p className="mt-2 text-sm text-[var(--gc-brown-soft)]">Saved on this device only.</p>
          <ul className="mt-4 space-y-2">
            {history.map((entry) => (
              <li key={entry.id}>
                <button
                  type="button"
                  className="flex min-h-11 w-full items-center justify-between rounded-xl border border-[var(--gc-line)] bg-white/80 px-3 text-left text-sm"
                  onClick={() => {
                    setProductName(entry.productName);
                    setBrand(entry.brand);
                    setIngredientsText(entry.ingredientsText);
                    setLifeStage(entry.lifeStage);
                    setSensitivities(entry.sensitivities);
                    setResult(null);
                  }}
                >
                  <span>
                    {entry.productName} · {entry.verdictLabel}
                  </span>
                  <span className="text-[var(--gc-brown-soft)]">{entry.score}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className={`${panelClass} text-sm`}>
        <h2 className="text-2xl">Sources</h2>
        <ul className="mt-3 space-y-2">
          <li>
            <a className="text-[#143047] underline decoration-[#9a6b22] underline-offset-4" href="https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets">
              ASPCA: People Foods to Avoid Feeding Your Pets
            </a>
          </li>
          <li>
            <a className="text-[#143047] underline decoration-[#9a6b22] underline-offset-4" href="https://www.fda.gov/animal-veterinary/outbreaks-and-advisories/fda-investigation-potential-link-between-certain-diets-and-canine-dilated-cardiomyopathy">
              FDA: diets and canine dilated cardiomyopathy
            </a>
          </li>
          <li>
            <a className="text-[#143047] underline decoration-[#9a6b22] underline-offset-4" href="https://www.aafco.org/consumers/understanding-pet-food/reading-labels/">
              AAFCO: Reading Pet Food Labels
            </a>
          </li>
          <li>
            <a className="text-[#143047] underline decoration-[#9a6b22] underline-offset-4" href="https://open.fda.gov/apis/food/enforcement/">
              openFDA food enforcement API
            </a>
          </li>
        </ul>
        <p className="mt-4 leading-6 text-[var(--gc-brown-soft)]">
          Catalog ingredient lists were copied from manufacturer or retailer pages in December 2026. Labels change. Always read the bag in your hand.
        </p>
      </section>
    </div>
  );
}

function FlagList({
  title,
  flags,
  empty,
}: {
  title: string;
  flags: AnalysisResult["redFlags"];
  empty: string;
}) {
  return (
    <section className={panelClass}>
      <h3 className="text-2xl">{title}</h3>
      {flags.length === 0 ? (
        <p className="mt-3 text-sm leading-7">{empty}</p>
      ) : (
        <ul className="mt-3 space-y-3">
          {flags.map((flag) => (
            <li key={flag.id} className="rounded-xl border border-[var(--gc-line)] bg-white/80 p-4">
              <p className="font-semibold">{flag.title}</p>
              <p className="mt-1 text-sm leading-6">{flag.detail}</p>
              {flag.matched.length > 0 ? <p className="mt-2 text-sm text-[var(--gc-brown-soft)]">Matched: {flag.matched.join(", ")}</p> : null}
              {flag.source ? (
                <p className="mt-2 text-sm">
                  <a className="text-[#143047] underline decoration-[#9a6b22] underline-offset-4" href={flag.source.url}>
                    {flag.source.publisher}: {flag.source.title}
                  </a>
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
