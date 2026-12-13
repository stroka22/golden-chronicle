import { permanentRedirect } from "next/navigation";

// Leo's videos now live at /leo (the canonical Leo's Corner hub).
export default function LeoVideosRedirect(): never {
  permanentRedirect("/leo");
}
