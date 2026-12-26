import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import {
  CHEAT_SHEET_FOOTER,
  CHEAT_SHEET_PDF_PATH,
  CHEAT_SHEET_WEB_PATH,
  cheatSheetGreenFlags,
  cheatSheetRedFlags,
  cheatSheetSensitivities,
  interpretLeadMagnetResponse,
  leadMagnetPayload,
  looksLikeEmail,
} from "./lead-magnet";

const root = path.join(__dirname, "..", "..");

test("client email check accepts normal addresses and rejects bad ones", () => {
  assert.equal(looksLikeEmail("  brian@example.com "), true);
  assert.equal(looksLikeEmail("not-an-email"), false);
  assert.equal(looksLikeEmail(""), false);
  assert.equal(looksLikeEmail("a@b"), false);
  assert.equal(looksLikeEmail("a..b@example.com"), false);
});

test("lead magnet payload matches the existing newsletter endpoint shape", () => {
  assert.deepEqual(leadMagnetPayload({ email: "  a@example.com ", website: "", sourcePath: "/label-check" }), {
    email: "a@example.com",
    goldenName: "",
    website: "",
    sourcePath: "/label-check",
  });
  assert.equal(leadMagnetPayload({ email: "a@example.com", website: "bot", sourcePath: null }).sourcePath, "/label-check");
  assert.equal(leadMagnetPayload({ email: "a@example.com", website: "bot", sourcePath: null }).website, "bot");
});

test("download is revealed after a successful or already-subscribed response", () => {
  const fresh = interpretLeadMagnetResponse(200, { ok: true, state: "subscribed" });
  assert.equal(fresh.unlocked, true);
  const already = interpretLeadMagnetResponse(200, { ok: true, state: "already" });
  assert.equal(already.unlocked, true);
  if (already.unlocked) assert.match(already.message, /already on the list/);
  const resub = interpretLeadMagnetResponse(200, { ok: true, state: "resubscribed" });
  assert.equal(resub.unlocked, true);
  // Honeypot responses are reported as ok by the endpoint; treat them like success without storing anything.
  assert.equal(interpretLeadMagnetResponse(200, { ok: true, state: "ignored" }).unlocked, true);
});

test("download stays hidden when the endpoint rejects the sign-up", () => {
  const bad = interpretLeadMagnetResponse(400, { ok: false, error: "Please enter a valid email address." });
  assert.equal(bad.unlocked, false);
  if (!bad.unlocked) assert.equal(bad.error, "Please enter a valid email address.");
  const limited = interpretLeadMagnetResponse(429, null);
  assert.equal(limited.unlocked, false);
  if (!limited.unlocked) assert.match(limited.error, /Something went wrong/);
  assert.equal(interpretLeadMagnetResponse(200, {}).unlocked, false);
});

test("cheat sheet content has 5 red flags, 4 green flags and the sensitivity watch-outs", () => {
  assert.equal(cheatSheetRedFlags.length, 5);
  assert.equal(cheatSheetGreenFlags.length, 4);
  const red = cheatSheetRedFlags.map((f) => f.title + " " + f.text).join(" ");
  for (const term of ["meat by-product", "animal fat", "Corn syrup", "cane molasses", "Propylene glycol", "BHA, BHT", "ethoxyquin", "Red 40", "Yellow 5", "pea protein", "large size dogs"]) {
    assert.ok(red.includes(term), "red flags mention " + term);
  }
  const green = cheatSheetGreenFlags.map((f) => f.title + " " + f.text).join(" ");
  for (const term of ["named animal protein", "AAFCO", "omega-3", "taurine", "glucosamine", "recall"]) {
    assert.ok(green.toLowerCase().includes(term.toLowerCase()), "green flags mention " + term);
  }
  assert.deepEqual(
    cheatSheetSensitivities.map((s) => s.title),
    ["Chicken & poultry", "Beef", "Dairy", "Wheat & soy"],
  );
  assert.equal(CHEAT_SHEET_FOOTER, "Educational only, not veterinary advice. © Golden Chronicle · goldenchronicle.com");
  assert.equal(CHEAT_SHEET_PDF_PATH, "/downloads/golden-retriever-food-label-cheat-sheet.pdf");
  assert.equal(CHEAT_SHEET_WEB_PATH, "/label-check/cheat-sheet");
});

test("printable PDF exists, is one page source, and the label-check page shows the lead magnet", () => {
  const pdf = path.join(root, "public", CHEAT_SHEET_PDF_PATH);
  assert.ok(existsSync(pdf), "PDF is in public/downloads");
  assert.equal(readFileSync(pdf).subarray(0, 5).toString("latin1"), "%PDF-");
  const labelCheck = readFileSync(path.join(root, "src/app/label-check/page.tsx"), "utf8");
  assert.ok(labelCheck.includes("<LabelCheatSheetSignup />"));
  const component = readFileSync(path.join(root, "src/components/label-check/label-cheat-sheet-signup.tsx"), "utf8");
  assert.ok(component.includes("NEWSLETTER_SUBSCRIBE_ENDPOINT"), "uses the existing newsletter endpoint");
  assert.ok(component.includes("download={CHEAT_SHEET_PDF_FILENAME}"));
});
