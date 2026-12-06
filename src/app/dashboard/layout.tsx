import { redirect } from "next/navigation";
import { getVerifiedUser } from "@/lib/data";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user } = await getVerifiedUser();
  if (!user) redirect("/login");
  return children;
}
