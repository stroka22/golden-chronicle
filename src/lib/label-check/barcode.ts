/** Digits-only barcode. UPC-A (12) and EAN-13 (13) are the usual pet-food codes. */
export function normalizeBarcode(value: string): string | null {
  const digits = value.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 14) return null;
  return digits;
}

export function barcodeLookupKeys(value: string): string[] {
  const digits = normalizeBarcode(value);
  if (!digits) return [];
  const keys = new Set<string>([digits]);
  if (digits.length === 12) keys.add(`0${digits}`);
  if (digits.length === 13 && digits.startsWith("0")) keys.add(digits.slice(1));
  if (digits.length === 14 && digits.startsWith("0")) keys.add(digits.slice(1));
  return [...keys];
}
