"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Owner = { id: string; name: string };

/**
 * Owner-only way back from a public view (the public Chronicle page, a secret link, the Digital
 * Edition flipbook) to the account. Renders nothing on the server and for visitors, so the page HTML
 * stays the same for everyone; after load it asks Supabase, as the signed-in user, whether that user
 * owns the Chronicle. Row level security only returns the row to its owner.
 */
export function OwnerPublicBar({
  slug,
  editionToken,
  mockOwner,
}: {
  slug?: string;
  editionToken?: string;
  /** Development previews only: show the bar without checking a session. */
  mockOwner?: Owner;
}) {
  const [owner, setOwner] = useState<Owner | null>(mockOwner ?? null);

  useEffect(() => {
    if (mockOwner) return;
    let cancelled = false;
    (async () => {
      const supabase = createClient();
      if (!supabase) return;
      const { data: sessionData } = await supabase.auth.getSession();
      const userId = sessionData.session?.user.id;
      if (!userId) return;
      let chronicleId: string | null = null;
      if (editionToken) {
        const { data } = await supabase
          .from("digital_edition_links")
          .select("chronicle_id")
          .eq("token", editionToken)
          .maybeSingle();
        chronicleId = (data?.chronicle_id as string | undefined) ?? null;
        if (!chronicleId) return;
      }
      let query = supabase.from("chronicles").select("id, name").eq("owner_id", userId);
      query = chronicleId ? query.eq("id", chronicleId) : query.eq("slug", slug ?? "");
      const { data } = await query.maybeSingle();
      if (!cancelled && data) setOwner({ id: data.id as string, name: data.name as string });
    })().catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [slug, editionToken, mockOwner]);

  if (!owner) return null;
  return (
    <nav
      aria-label="Your account"
      data-owner-bar=""
      className="sticky top-16 z-30 border-b border-[var(--gc-line)] bg-[rgba(252,247,238,0.96)] backdrop-blur-sm print:hidden"
    >
      <div className="mx-auto flex min-h-12 w-full max-w-3xl items-center gap-2 px-4 sm:px-8">
        <Link
          href="/dashboard"
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full pr-2 text-[0.95rem] font-semibold text-[#1F3D2E] no-underline hover:text-[#8E2C3F]"
        >
          <span aria-hidden="true" className="text-lg leading-none">←</span>
          <span>Your Chronicles</span>
        </Link>
        <Link
          href={"/dashboard/chronicles/" + owner.id}
          className="ml-auto inline-flex min-h-11 min-w-0 items-center rounded-full border border-[#1F3D2E] px-4 text-[0.9rem] font-semibold text-[#1F3D2E] no-underline hover:bg-[#1F3D2E] hover:text-[#fcf7ee]"
        >
          <span className="truncate">Edit {owner.name}&apos;s Chronicle</span>
        </Link>
      </div>
    </nav>
  );
}
