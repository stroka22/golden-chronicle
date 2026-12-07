/** Public measurement and webmaster tokens. Invalid values are ignored so a bad env var cannot inject markup. */

export function publicToken(value: string | undefined) {
  const trimmed = value?.trim() ?? "";
  if (!/^[A-Za-z0-9_-]{8,128}$/.test(trimmed)) return undefined;
  return trimmed;
}

/** GA4 measurement IDs look like G-XXXXXXXX. Universal Analytics IDs are not accepted. */
export function gaMeasurementId(value: string | undefined) {
  const trimmed = value?.trim() ?? "";
  if (!/^G-[A-Z0-9]+$/.test(trimmed)) return undefined;
  return trimmed;
}
