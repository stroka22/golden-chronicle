import { mainPhotoUrls } from "@/lib/data";
import { createClient } from "@/lib/supabase/server";

export type FeaturedChronicleCard = {
  slug: string;
  name: string;
  dedication: string | null;
  portraitUrl: string | null;
};

export async function getFeaturedChronicle(): Promise<FeaturedChronicleCard | null> {
  try {
    const supabase = await createClient();
    if (!supabase) return null;

    const { data, error } = await supabase
      .from("chronicles")
      .select("id, slug, name, dedication, portrait_path")
      .eq("privacy", "public")
      .not("featured_at", "is", null)
      .order("featured_at", { ascending: false, nullsFirst: false })
      .order("slug", { ascending: true })
      .limit(1)
      .maybeSingle();

    // Missing featured_at (42703) on an unmigrated database is an empty state,
    // as are no selection and other temporarily unavailable query results.
    if (error || !data) return null;

    const portraitUrl =
      (await mainPhotoUrls(supabase, [{ id: data.id as string, portrait_path: data.portrait_path as string | null }]).catch(() => null))?.get(
        data.id as string,
      ) ?? null;

    return {
      slug: data.slug,
      name: data.name,
      dedication: data.dedication,
      portraitUrl,
    };
  } catch {
    return null;
  }
}
