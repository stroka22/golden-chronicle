import type { ChroniclePrivacy } from "@/lib/config";

const extensionPattern = /^(jpg|jpeg|png|webp|gif|mp4|webm|mov)$/;

export function storagePath(input: {
  ownerId: string;
  chronicleId: string;
  privacy: ChroniclePrivacy;
  shareToken: string;
  mediaId: string;
  ext: string;
}) {
  const ext = input.ext.toLowerCase();
  if (!extensionPattern.test(ext)) {
    throw new Error("Unsupported file extension.");
  }
  const file = `${input.mediaId}.${ext}`;
  const base = `${input.ownerId}/${input.chronicleId}`;
  if (input.privacy === "link") {
    return `${base}/${input.shareToken}/${file}`;
  }
  return `${base}/${file}`;
}
