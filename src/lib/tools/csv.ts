type CsvValue = string | number | null | undefined;

/** Quote all fields and neutralize spreadsheet formulas in user-entered text. */
export function csvCell(value: CsvValue): string {
  let text = value == null ? "" : String(value);
  if (typeof value === "string" && (/^\s*[=+\-@]/.test(text) || /^[\t\r\n]/.test(text))) {
    text = `'${text}`;
  }
  return `"${text.replaceAll('"', '""')}"`;
}

export function toCsv(rows: readonly (readonly CsvValue[])[]): string {
  return rows.map((row) => row.map(csvCell).join(",")).join("\r\n") + "\r\n";
}
