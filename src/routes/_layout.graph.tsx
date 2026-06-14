import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/dashboard/PageHero";
import { PrivilegeGraph } from "@/components/dashboard/PrivilegeGraph";

export const Route = createFileRoute("/_layout/graph")({
  component: GraphRoute,
});

function GraphRoute() {
  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Privilege Graph"
        title="Map users to roles, systems, and sensitive paths"
        description="This view is useful when analysts need blast-radius context, not just a score. Follow risky identities through their entitlements into the systems and resources they can reach."
      />
      <PrivilegeGraph />
    </div>
  );
}
