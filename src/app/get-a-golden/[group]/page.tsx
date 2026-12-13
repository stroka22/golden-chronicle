import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SubgroupIndex } from "@/components/section-hub";
import { subgroupPages } from "@/content/guides";
import { subgroupById } from "@/content/taxonomy";
import { pageMetadata } from "@/lib/metadata";

const sectionId = "get-a-golden" as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return subgroupPages()
    .filter((page) => page.section === sectionId)
    .map((page) => ({ group: page.group }));
}

export async function generateMetadata({ params }: { params: Promise<{ group: string }> }): Promise<Metadata> {
  const { group } = await params;
  const info = subgroupById(sectionId, group);
  if (!info) return {};
  return pageMetadata({ title: info.label, description: info.description, path: `/get-a-golden/${group}` });
}

export default async function GetAGoldenGroupPage({ params }: { params: Promise<{ group: string }> }) {
  const { group } = await params;
  if (!subgroupPages().some((page) => page.section === sectionId && page.group === group)) notFound();
  return <SubgroupIndex sectionId={sectionId} groupId={group} />;
}
