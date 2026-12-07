import { pageMetadata } from "@/lib/metadata";

export function toolMetadata(title: string, description: string, path: string) {
  return pageMetadata({ title, description, path });
}
