import { checkAdmin } from "@/lib/admin-auth";
import { loadAdminSubscribers, subscribersCsv, subscribersCsvFilename } from "@/lib/admin-subscribers";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

const noIndex = { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "private, no-store" };

export async function GET() {
  const gate = await checkAdmin();
  if (gate.kind === "signed-out") return new Response("Sign in required.", { status: 401, headers: noIndex });
  if (gate.kind === "forbidden") return new Response("Not found.", { status: 404, headers: noIndex });

  const admin = createAdminClient();
  if (!admin) return new Response("Not configured.", { status: 503, headers: noIndex });

  const data = await loadAdminSubscribers(admin);
  if (!data.available) return new Response("The email list is not available yet.", { status: 503, headers: noIndex });
  return new Response(subscribersCsv(data.rows), {
    status: 200,
    headers: {
      ...noIndex,
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${subscribersCsvFilename()}"`,
    },
  });
}
