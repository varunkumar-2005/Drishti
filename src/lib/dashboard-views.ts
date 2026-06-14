import { alerts, aiSummary, compliance, connectedSystems, departments, headerStats, investigations, riskDistribution } from "./dashboard-data";

export const investigationStageCounts = ["Open", "In Review", "Escalated", "Triaged"].map((status) => ({
  status,
  count: investigations.filter((item) => item.status === status).length,
}));

export const investigationSeverityCounts = ["Critical", "High", "Medium", "Low"].map((level) => ({
  level,
  count: investigations.filter((item) => item.level === level).length,
}));

export const alertSeverityCounts = ["Critical", "High", "Medium", "Low"].map((level) => ({
  level,
  count: alerts.filter((item) => item.severity === level).length,
}));

export const remediationPlaybooks = [
  {
    title: "Dormant privileged identity rollback",
    owner: "IAM Operations",
    impact: `${aiSummary.spotlightUser.systems.length} systems touched`,
    steps: [
      "Suspend the user session and revoke privileged sessions.",
      "Validate business need with the department owner.",
      "Rotate credentials and remove high-risk entitlements.",
    ],
  },
  {
    title: "After-hours data access verification",
    owner: "SOC Tier 2",
    impact: `${alerts.length} active alerts in queue`,
    steps: [
      "Correlate the alert with endpoint and VPN telemetry.",
      "Confirm whether the access window matches approved change work.",
      "Escalate for containment if the timeline cannot be justified.",
    ],
  },
  {
    title: "Cross-department access review",
    owner: "GRC and Managers",
    impact: `${riskDistribution[1]?.count ?? 0} users in pattern`,
    steps: [
      "Review role-to-resource mapping against least-privilege standards.",
      "Approve, narrow, or revoke the entitlement set.",
      "Record exception notes for auditors and recurrence tracking.",
    ],
  },
];

export const agentBlueprint = [
  {
    key: "orchestrator",
    name: "Coordinator",
    summary: "Routes the question, merges specialist outputs, and drafts the final operator answer.",
  },
  {
    key: "triage",
    name: "Triage Agent",
    summary: "Focuses on anomalies, blast radius, and immediate analyst next steps.",
  },
  {
    key: "compliance",
    name: "Compliance Agent",
    summary: "Maps identity behavior to control gaps and audit-ready explanations.",
  },
  {
    key: "remediation",
    name: "Remediation Agent",
    summary: "Produces least-privilege actions, rollback notes, and ticket-ready guidance.",
  },
  {
    key: "executive",
    name: "Executive Agent",
    summary: "Condenses technical output into a leadership brief with priority and confidence.",
  },
];

export const settingsChecklist = [
  {
    title: "Server-only Groq credential",
    value: "GROQ_API_KEY",
    detail: "Store the key in a root .env file and read it only through server-only helpers.",
  },
  {
    title: "Optional model override",
    value: "GROQ_MODEL",
    detail: "Lets you swap the assistant model without changing source code.",
  },
  {
    title: "Dataset refresh",
    value: "npm run generate:data",
    detail: "Rebuilds the dashboard export from identity_users.csv and identity_events.csv.",
  },
];

export const identityPipeline = [
  {
    step: "Ingest and normalize",
    detail: "Load identity snapshots, audit events, HR context, and entitlement feeds into one schema.",
  },
  {
    step: "Detect and score",
    detail: "Blend rule-based signals with anomaly detection to rank stale, over-privileged, and unusual identities.",
  },
  {
    step: "Enrich with context",
    detail: "Attach peer baselines, department policy, business exceptions, and labeled anomaly evidence.",
  },
  {
    step: "Orchestrate agents",
    detail: "Ask specialist agents to explain risk, controls impact, blast radius, and remediation options.",
  },
  {
    step: "Deliver action",
    detail: "Publish analyst queues, executive summaries, and ticket-ready remediation playbooks.",
  },
];

export const systemCoverage = connectedSystems.map((system, index) => ({
  ...system,
  users: investigations.filter((item) => item.systems.includes(system.name)).length + index + 1,
}));

export const routeSnapshots = {
  alerts,
  aiSummary,
  compliance,
  departments,
  headerStats,
  investigations,
};
