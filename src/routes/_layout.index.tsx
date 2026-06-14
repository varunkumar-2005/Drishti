import { createFileRoute } from "@tanstack/react-router";
import { Compliance } from "@/components/dashboard/Compliance";
import { DepartmentHeatmap } from "@/components/dashboard/DepartmentHeatmap";
import { InvestigationTable } from "@/components/dashboard/InvestigationTable";
import { KpiCards } from "@/components/dashboard/KpiCards";
import { PageHero } from "@/components/dashboard/PageHero";
import { PrivilegeGraph } from "@/components/dashboard/PrivilegeGraph";
import { RiskDistribution } from "@/components/dashboard/RiskDistribution";
import { RiskTrend } from "@/components/dashboard/RiskTrend";
import { aiSummary, headerStats } from "@/lib/dashboard-data";

export const Route = createFileRoute("/_layout/")({
  component: OverviewRoute,
});

function OverviewRoute() {
  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Executive Overview"
        title="Identity sprawl and privilege abuse command center"
        description={`Monitor ${headerStats.userCount} identities, ${headerStats.eventCount} activity records, and ${aiSummary.criticalUsers} critical users with one investigation-first workspace.`}
      />

      <KpiCards />

      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <RiskTrend />
        <RiskDistribution />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <DepartmentHeatmap />
        <Compliance />
      </div>

      <InvestigationTable />
      <PrivilegeGraph />
    </div>
  );
}
