import type { Metadata } from "next";
import GlassyDashboardDemo from "@/components/glassy-dashboard-demo";

export const metadata: Metadata = {
  title: "Glassy Dashboard",
  description: "A spatial analytics workspace with glass panels, animated charts, and local CSV export.",
};

export default function GlassyDashboardPage() {
  return <GlassyDashboardDemo />;
}
