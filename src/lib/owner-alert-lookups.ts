import type { createAdminClient } from "@/lib/supabase/admin";

type AdminClient = NonNullable<ReturnType<typeof createAdminClient>>;

/** Chronicle name and slug for an alert. Never throws. */
export async function chronicleLabel(admin: AdminClient, chronicleId: string) {
  try {
    const { data } = await admin.from("chronicles").select("name, slug").eq("id", chronicleId).maybeSingle();
    return { name: (data?.name as string | undefined) ?? null, slug: (data?.slug as string | undefined) ?? null };
  } catch {
    return { name: null, slug: null };
  }
}

/** The account email of a buyer, for an alert. Never throws. */
export async function buyerEmailFor(admin: AdminClient, userId: string) {
  try {
    const { data } = await admin.auth.admin.getUserById(userId);
    return data?.user?.email ?? null;
  } catch {
    return null;
  }
}
