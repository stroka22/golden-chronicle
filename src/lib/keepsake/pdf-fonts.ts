import path from "node:path";
import { Font } from "@react-pdf/renderer";

/**
 * Embedded fonts for every keepsake PDF. Printers (RPI Print preflight) reject PDFs whose fonts are
 * not embedded, and react-pdf's built-in Times/Helvetica are never embedded. Tinos (Apache 2.0) and
 * Liberation Sans (OFL) have the same metrics as Times and Helvetica, so layouts do not move.
 */
const dir = path.join(process.cwd(), "src/assets/fonts");
Font.register({ family: "GC Serif", fonts: [
  { src: path.join(dir, "Tinos-Regular.ttf") },
  { src: path.join(dir, "Tinos-Italic.ttf"), fontStyle: "italic" },
] });
Font.register({ family: "GC Serif Italic", src: path.join(dir, "Tinos-Italic.ttf") });
Font.register({ family: "GC Sans", src: path.join(dir, "LiberationSans-Regular.ttf") });

export const serifFont = "GC Serif";
export const italicFont = "GC Serif Italic";
export const sansFont = "GC Sans";
