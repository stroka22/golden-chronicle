import { isUnsubscribeToken, unsubscribeByToken } from "@/lib/newsletter";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

// Mail clients' one-click unsubscribe (RFC 8058) posts here directly.
export async function POST(request: Request) {
  const token = new URL(request.url).searchParams.get("token");
  const result = await unsubscribeByToken(token, createAdminClient());
  const status = result === "unsubscribed" || result === "already" ? 200 : result === "invalid" ? 400 : 503;
  return new Response(result, { status, headers: { "Cache-Control": "no-store" } });
}

// A plain link opens the friendly confirmation page instead.
export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token") ?? "";
  const target = new URL("/unsubscribe", request.url);
  if (isUnsubscribeToken(token)) target.searchParams.set("token", token);
  return Response.redirect(target, 303);
}
