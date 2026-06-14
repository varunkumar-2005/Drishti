import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { KpiCards } from "@/components/dashboard/KpiCards";
import { RiskTrend } from "@/components/dashboard/RiskTrend";
import { RiskDistribution } from "@/components/dashboard/RiskDistribution";
import { DepartmentHeatmap } from "@/components/dashboard/DepartmentHeatmap";
import { InvestigationTable } from "@/components/dashboard/InvestigationTable";
import { PrivilegeGraph } from "@/components/dashboard/PrivilegeGraph";
import { Compliance } from "@/components/dashboard/Compliance";
import { RightPanel } from "@/components/dashboard/RightPanel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IdentityGuard AI — Executive Overview" },
      { name: "description", content: "AI-powered identity risk detection and access governance dashboard for the modern enterprise SOC." },
      { property: "og:title", content: "IdentityGuard AI" },
      { property: "og:description", content: "Identity Threat Intelligence Platform" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <div className="flex min-h-screen w-full text-foreground">
      <Sidebar />

      <div className="flex-1 flex min-w-0">
        <main className="flex-1 min-w-0 flex flex-col">
          <Header />

          <div className="flex-1 p-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
              className="flex items-end justify-between gap-4 flex-wrap"
            >
              <div>
                <h1 className="font-display font-bold text-[28px] tracking-tight leading-tight">
                  Executive Overview
                </h1>
                <p className="text-sm text-muted-foreground mt-1">
                  Real-time identity security posture across all connected systems.
                </p>
              </div>
              <div className="flex items-center gap-2 text-[11.5px]">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--low)]/15 text-[var(--low)] font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--low)] pulse-dot" /> All systems operational
                </span>
                <span className="text-muted-foreground font-mono">Last sync: 12s ago</span>
              </div>
            </motion.div>

            <section id="section-overview" className="scroll-mt-24"><KpiCards /></section>

            <section id="section-analytics" className="scroll-mt-24 grid grid-cols-12 gap-5">
              <div className="col-span-12 xl:col-span-5"><RiskTrend /></div>
              <div className="col-span-12 md:col-span-6 xl:col-span-4"><RiskDistribution /></div>
              <div className="col-span-12 md:col-span-6 xl:col-span-3"><DepartmentHeatmap /></div>
            </section>

            <section id="section-graph" className="scroll-mt-24"><PrivilegeGraph /></section>

            <section id="section-investigations" className="scroll-mt-24"><InvestigationTable /></section>

            <section id="section-compliance" className="scroll-mt-24"><Compliance /></section>

            <footer className="pt-2 pb-4 text-center text-[11px] text-muted-foreground">
              IdentityGuard AI · Identity Threat Intelligence Platform · v2.4.1
            </footer>
          </div>
        </main>

        <RightPanel />
      </div>
    </div>
  );
}
