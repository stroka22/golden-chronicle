import { LeoClipCallout } from "@/components/leo-clip-callout";
import { getLeoVideo, leoClipPlacements } from "@/data/leo-videos";

/** Renders the Leo Short assigned to this page path, or nothing. */
export function LeoClip({ path }: { path: string }) {
  const id = leoClipPlacements[path];
  return id ? <LeoClipCallout video={getLeoVideo(id)} /> : null;
}
