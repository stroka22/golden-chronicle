import { signPaths } from "@/lib/data";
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
      .select("slug, name, dedication, portrait_path")
      .eq("privacy", "public")
      .not("featured_at", "is", null)
      .order("featured_at", { ascending: false, nullsFirst: false })
      .order("slug", { ascending: true })
      .limit(1)
      .maybeSingle();

    // Missing featured_at (42703) on an unmigrated database is an empty state,
    // as are no selection and other temporarily unavailable query results.
    if (error || !data) return null;

    let portraitUrl: string | null = null;
    if (data.portrait_path) {
      const signed = await signPaths(supabase, [data.portrait_path]).catch(() => null);
      portraitUrl = signed?.get(data.portrait_path) ?? null;
    }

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
