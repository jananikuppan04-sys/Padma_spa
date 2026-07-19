import type { Metadata } from "next";
import { AdminLogin } from "@/components/admin-login";

export const metadata: Metadata = { title: "Owner Login" };

export default function AdminLoginPage() {
  return <section className="section admin-login-section"><div className="shell"><AdminLogin /></div></section>;
}
