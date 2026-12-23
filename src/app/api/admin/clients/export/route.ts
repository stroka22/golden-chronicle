import { checkAdmin } from "@/lib/admin-auth";
import { clientsCsv, clientsCsvFilename, loadAdminClients } from "@/lib/admin-clients";
import { siteConfig } from "@/lib/config";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

const noIndex = { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "private, no-store" };

function deny(status: 401 | 404) {
  return new Response(status === 401 ? "Sign in required." : "Not found.", { status, headers: noIndex });
}

export async function GET() {
  const gate = await checkAdmin();
  if (gate.kind === "signed-out") return deny(401);
  if (gate.kind === "forbidden") return deny(404);

  const admin = createAdminClient();
  if (!admin) return new Response("Not configured.", { status: 503, headers: noIndex });

  try {
    const data = await loadAdminClients(admin);
    return new Response(clientsCsv(data.chronicles, siteConfig.url), {
      status: 200,
      headers: {
        ...noIndex,
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${clientsCsvFilename()}"`,
      },
    });
  } catch {
    return new Response("Could not export right now.", { status: 500, headers: noIndex });
  }
}
