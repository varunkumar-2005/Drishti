import { createFileRoute } from "@tanstack/react-router";
import { Compliance } from "@/components/dashboard/Compliance";
import { DepartmentHeatmap } from "@/components/dashboard/DepartmentHeatmap";
import { KpiCards } from "@/components/dashboard/KpiCards";
import { PageHero } from "@/components/dashboard/PageHero";
import { RiskDistribution } from "@/components/dashboard/RiskDistribution";
import { RiskTrend } from "@/components/dashboard/RiskTrend";
import {
  alertSeverityCounts,
  investigationSeverityCounts,
  investigationStageCounts,
} from "@/lib/dashboard-views";

export const Route = createFileRoute("/_layout/analytics")({
  component: AnalyticsRoute,
});

function AnalyticsRoute() {
  const sections = [
    { title: "Investigation Stages", items: investigationStageCounts },
    { title: "User Severity Split", items: investigationSeverityCounts },
    { title: "Alert Severity Split", items: alertSeverityCounts },
  ];

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Risk Analytics"
        title="Behavioral signals, severity mix, and control pressure"
        description="Use the analytics view to validate whether stale access, after-hours behavior, and cross-department activity are clustering into real operational risk."
      />

      <KpiCards />

      <div className="grid gap-6 xl:grid-cols-[1.45fr_1fr]">
        <RiskTrend />
        <RiskDistribution />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr_1fr]">
        {sections.map((section) => (
          <div key={section.title} className="glass rounded-2xl p-5">
            <h3 className="font-display text-[15px] font-semibold tracking-tight">
              {section.title}
            </h3>
            <div className="mt-4 space-y-3">
              {section.items.map((item) => {
                const label = "status" in item ? item.status : item.level;
                return (
                  <div
                    key={label}
                    className="flex items-center justify-between rounded-lg border border-border/50 bg-white/[0.03] px-3 py-2.5"
                  >
                    <span className="text-sm text-foreground/90">{label}</span>
                    <span className="font-mono text-sm font-semibold">{item.count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <DepartmentHeatmap />
        <Compliance />
      </div>
    </div>
  );
}
