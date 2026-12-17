"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getVerifiedUser } from "@/lib/data";
import { isHardcoverAdmin } from "@/lib/hardcover/admin";
import { submitHardcoverOrder } from "@/lib/hardcover/fulfillment";

export async function sendToPrinter(formData: FormData) {
  const { user } = await getVerifiedUser();
  if (!user || !isHardcoverAdmin(user.email)) redirect("/dashboard");
  const id = String(formData.get("orderId") ?? "");
  const result = await submitHardcoverOrder(id, { manual: true });
  revalidatePath("/dashboard/print-orders");
  const notice = result.status === "submitted" ? "sent" : result.status === "failed" ? "failed" : result.reason;
  redirect("/dashboard/print-orders?notice=" + encodeURIComponent(notice));
}
