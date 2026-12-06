import { readFile } from "node:fs/promises";
import path from "node:path";

export async function sealDataUrl() {
  const bytes = await readFile(path.join(process.cwd(), "public/golden-chronicle-seal.png"));
  return `data:image/png;base64,${bytes.toString("base64")}`;
}
