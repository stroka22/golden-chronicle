/**
 * Golden Retriever Food Label Red-Flag Cheat Sheet: the free printable lead magnet on /label-check.
 * Sign-ups go through the existing /api/newsletter/subscribe endpoint (email_subscribers), unchanged.
 */

export const CHEAT_SHEET_PDF_PATH = "/downloads/golden-retriever-food-label-cheat-sheet.pdf";
export const CHEAT_SHEET_PDF_FILENAME = "golden-retriever-food-label-cheat-sheet.pdf";
export const CHEAT_SHEET_WEB_PATH = "/label-check/cheat-sheet";
export const NEWSLETTER_SUBSCRIBE_ENDPOINT = "/api/newsletter/subscribe";

export type LeadMagnetResponse = { ok?: boolean; state?: string; message?: string; error?: string };

export type LeadMagnetOutcome =
  | { unlocked: true; message: string }
  | { unlocked: false; error: string };

/** Quick client-side check so an empty or malformed address never hits the endpoint. */
export function looksLikeEmail(value: string): boolean {
  const email = value.trim();
  return email.length >= 3 && email.length <= 320 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && !email.includes("..");
}

/** Body sent to the existing newsletter endpoint. Same shape as the site newsletter form. */
export function leadMagnetPayload(input: { email: string; website: string; sourcePath: string | null }) {
  return {
    email: input.email.trim(),
    goldenName: "",
    website: input.website,
    sourcePath: input.sourcePath ?? "/label-check",
  };
}

/** Decide whether to reveal the download, based on the endpoint's HTTP status and JSON body. */
export function interpretLeadMagnetResponse(status: number, body: LeadMagnetResponse | null | undefined): LeadMagnetOutcome {
  const data = body ?? {};
  if (status >= 200 && status < 300 && data.ok) {
    if (data.state === "already") {
      return { unlocked: true, message: "You're already on the list. Your cheat sheet is ready below." };
    }
    return {
      unlocked: true,
      message: "You're on the list! Your cheat sheet is ready below, and your Golden Care Checklist is on its way to your inbox.",
    };
  }
  return { unlocked: false, error: data.error ?? "Something went wrong. Please try again." };
}

export const cheatSheetRedFlags: { title: string; text: string }[] = [
  {
    title: "Vague, unnamed meats",
    text: "Look for “meat by-product,” “meat and bone meal,” “animal fat,” or “animal digest.” The species isn’t named on those lines, so you can’t tell what your Golden is eating.",
  },
  {
    title: "Added sugars & syrups",
    text: "Corn syrup, cane molasses, sugar, or honey add calories a weight-prone Golden doesn’t need. Propylene glycol, a humectant in some soft treats, is also worth reviewing with your vet.",
  },
  {
    title: "Artificial dyes & synthetic preservatives",
    text: "Red 40, Yellow 5 and other artificial colors are cosmetic and add no nutrition. Synthetic preservatives include BHA, BHT and ethoxyquin; mixed tocopherols (vitamin E) are a common alternative.",
  },
  {
    title: "Ingredient splitting",
    text: "Ingredients are listed by weight. Several forms of the same thing, such as peas, pea protein, pea starch (or corn, corn gluten, corn starch), each sit lower on the list, which can hide their combined share.",
  },
  {
    title: "No large-breed growth statement on puppy food",
    text: "Goldens are a large breed. For a Golden puppy, look for AAFCO wording that includes “growth of large size dogs (70 lb or more as an adult).” If it’s missing, ask your vet before feeding it.",
  },
];

export const cheatSheetGreenFlags: { title: string; text: string }[] = [
  {
    title: "A named animal protein first",
    text: "The first ingredient names the animal, such as chicken, salmon, lamb, or beef, or a named meal like chicken meal.",
  },
  {
    title: "A clear AAFCO statement for the life stage",
    text: "Look for “formulated to meet” AAFCO Dog Food Nutrient Profiles or “animal feeding tests using AAFCO procedures,” matched to your Golden’s stage: large-breed growth for puppies, adult maintenance, or all life stages that include large-size growth.",
  },
  {
    title: "Transparent omega-3, taurine & joint support",
    text: "Named sources such as fish oil, salmon oil, or flaxseed for omega-3s, listed taurine, and joint ingredients such as glucosamine or chondroitin. Ask your vet whether amounts suit your dog.",
  },
  {
    title: "A clean recall check",
    text: "Search the brand and product in the FDA’s pet food recall list before you buy, and again if the lot or formula changes.",
  },
];

export const cheatSheetSensitivities: { title: string; words: string }[] = [
  { title: "Chicken & poultry", words: "chicken, chicken meal, chicken fat, poultry, turkey, duck" },
  { title: "Beef", words: "beef, beef meal, beef fat, cattle" },
  { title: "Dairy", words: "milk, whey, cheese, casein, lactose, yogurt" },
  { title: "Wheat & soy", words: "wheat, wheat gluten, soy, soybean meal, soya" },
];

export const CHEAT_SHEET_FOOTER = "Educational only, not veterinary advice. © Golden Chronicle · goldenchronicle.com";
