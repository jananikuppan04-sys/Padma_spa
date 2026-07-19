import type { Metadata } from "next";
import { RewardsDashboard } from "@/components/rewards-dashboard";

export const metadata: Metadata = { title: "Rewards & Profile" };

export default function RewardsPage() {
  return <section className="section rewards-page"><div className="shell"><RewardsDashboard /></div></section>;
}
