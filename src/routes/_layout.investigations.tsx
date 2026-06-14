import { createFileRoute } from "@tanstack/react-router";
import { InvestigationTable } from "@/components/dashboard/InvestigationTable";
import { PageHero } from "@/components/dashboard/PageHero";
import { alerts, investigations } from "@/lib/dashboard-data";

export const Route = createFileRoute("/_layout/investigations")({
  component: InvestigationsRoute,
});

function InvestigationsRoute() {
  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Investigations"
        title="Priority queue for analyst action"
        description={`Focus on ${investigations.length} top identities and correlate them against ${alerts.length} active alerts before opening tickets or removing access.`}
      />
      <InvestigationTable />
    </div>
  );
}
