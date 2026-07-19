import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin-dashboard";

export const metadata: Metadata = { title: "Owner Dashboard", robots: { index: false, follow: false } };

export default function AdminPage() {
  return <section className="section admin-section"><div className="shell admin-shell"><AdminDashboard /></div></section>;
}
