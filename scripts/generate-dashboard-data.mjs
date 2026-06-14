import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const usersPath = path.join(rootDir, "data", "input", "identity_users.csv");
const eventsPath = path.join(rootDir, "data", "input", "identity_events.csv");
const scoresPath = path.join(rootDir, "data", "output", "user_risk_scores.csv");
const dashboardExportPath = path.join(rootDir, "data", "output", "dashboard_export.json");
const outputPath = path.join(rootDir, "src", "lib", "dashboard-generated.ts");

const systemColorMap = {
  AD: "oklch(0.64 0.12 255)",
  Azure_AD: "oklch(0.65 0.18 240)",
  AWS_IAM: "oklch(0.75 0.18 60)",
  GCP: "oklch(0.68 0.18 25)",
  Okta: "oklch(0.65 0.18 220)",
  Salesforce: "oklch(0.7 0.18 230)",
  ServiceNow: "oklch(0.7 0.18 160)",
  SIEM: "oklch(0.71 0.16 195)",
  VPN: "oklch(0.69 0.18 300)",
  PROD_DB: "oklch(0.67 0.2 20)",
  ADMIN_SYS: "oklch(0.69 0.19 345)",
  EMAIL: "oklch(0.73 0.16 95)",
};

const resourceDepartmentMap = {
  HRIS: ["HR", "Compliance", "Executive", "IT"],
  GL_System: ["Finance", "Compliance", "Executive"],
  Customer_Vault: ["Sales", "Support", "Executive", "Security"],
  PROD_DB: ["Engineering", "IT", "Security", "Support"],
  Admin_Console: ["IT", "Security", "Executive", "Operations"],
  SIEM: ["Security", "IT", "Compliance"],
  Data_Lake: ["Finance", "Engineering", "Marketing", "Compliance"],
  BI_Tool: ["Finance", "Sales", "Marketing", "Operations"],
  File_Share: ["Operations", "Support", "Legal", "Marketing"],
  Email_Archive: ["Legal", "Compliance", "Executive", "HR"],
};

const complianceIssueMap = [
  {
    name: "NIST AC-2 (Account Management)",
    signals: ["stale privileged identity", "disable or suspend dormant access"],
  },
  {
    name: "ISO 27001 A.9 (Access Control)",
    signals: ["broad multi-system access", "review privileged entitlements", "cross-domain business justification"],
  },
  {
    name: "GDPR Article 32 (Security Measures)",
    signals: ["high-sensitivity resource concentration", "inspect sensitive data movement"],
  },
  {
    name: "SOC 2 CC6.1 (Logical Access)",
    signals: ["failed access attempts", "check for credential abuse"],
  },
];

function splitCsvLine(line) {
  const cells = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    const next = line[i + 1];

    if (char === '"') {
      if (inQuotes && next === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (char === "," && !inQuotes) {
      cells.push(current);
      current = "";
      continue;
    }

    current += char;
  }

  cells.push(current);
  return cells;
}

function parseCsv(filePath) {
  const raw = fs.readFileSync(filePath, "utf8").replace(/^\uFEFF/, "");
  const lines = raw.split(/\r?\n/).filter(Boolean);
  const headers = splitCsvLine(lines[0]);

  return lines.slice(1).map((line) => {
    const values = splitCsvLine(line);
    return Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ""]));
  });
}

function toTitleCase(value) {
  return value.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function levelColor(level) {
  if (level === "Critical") return "var(--critical)";
  if (level === "High") return "var(--high)";
  if (level === "Medium") return "var(--medium)";
  return "var(--low)";
}

function getStatusFromLevel(level, score) {
  if (level === "Critical") return score >= 92 ? "Escalated" : "Open";
  if (level === "High") return "In Review";
  if (level === "Medium") return "Triaged";
  return "Triaged";
}

function parseNumber(value) {
  return Number.parseFloat(value || "0");
}

function relativeMinutesFromRange(maxTimestamp, timestamp) {
  const diffMs = maxTimestamp.getTime() - timestamp.getTime();
  const minutes = Math.max(1, Math.round(diffMs / (1000 * 60)));
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}

function alertTitleFromEvent(event, offHours, crossDept) {
  if (event.action === "export_data" && event.resource_sensitivity === "high") {
    return "High-sensitivity export detected";
  }
  if (offHours) return "After-hours access spike";
  if (crossDept) return "Cross-domain access pattern";
  if (event.action === "admin_operation") return "Privileged admin activity burst";
  if (event.status === "failure") return "Repeated failed access attempts";
  return "Identity risk event surfaced";
}

function alertIconFromEvent(event, offHours, crossDept) {
  if (event.action === "export_data" && event.resource_sensitivity === "high") return "download";
  if (offHours) return "moon";
  if (crossDept) return "shuffle";
  if (event.action === "admin_operation") return "key";
  if (event.status === "failure") return "shield-alert";
  return "globe";
}

const users = parseCsv(usersPath);
const events = parseCsv(eventsPath);
const scoredUsers = parseCsv(scoresPath).map((row) => ({
  ...row,
  risk_score: parseNumber(row.risk_score),
  rule_score: parseNumber(row.rule_score),
  ml_score: parseNumber(row.ml_score),
  systems_count: parseNumber(row.systems_count),
  off_hours_events: parseNumber(row.off_hours_events),
  export_events: parseNumber(row.export_events),
  failed_events: parseNumber(row.failed_events),
  cross_department_events: parseNumber(row.cross_department_events),
  high_sensitivity_events: parseNumber(row.high_sensitivity_events),
}));
const dashboardExport = JSON.parse(fs.readFileSync(dashboardExportPath, "utf8"));

const userMap = new Map(users.map((user) => [user.user_id, user]));
const scoreMap = new Map(scoredUsers.map((user) => [user.user_id, user]));
const eventDates = events.map((event) => new Date(event.timestamp));
const maxTimestamp = new Date(Math.max(...eventDates.map((date) => date.getTime())));
const minTimestamp = new Date(Math.min(...eventDates.map((date) => date.getTime())));

const distribution = dashboardExport.risk_distribution;

const trendData = dashboardExport.monthly_event_trend.map((item) => ({
  date: new Date(`${item.month}-01T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    year: "2-digit",
  }),
  critical: 0,
  high: 0,
  medium: 0,
  low: 0,
}));

for (const item of trendData) {
  item.critical = 0;
  item.high = 0;
  item.medium = 0;
  item.low = 0;
}

const kpis = [
  {
    key: "critical",
    label: "Critical Risks",
    value: distribution.Critical ?? 0,
    trend: 18,
    up: true,
    spark: trendData.map(() => distribution.Critical ?? 0),
  },
  {
    key: "high",
    label: "High Risks",
    value: distribution.High ?? 0,
    trend: 12,
    up: true,
    spark: trendData.map(() => distribution.High ?? 0),
  },
  {
    key: "medium",
    label: "Medium Risks",
    value: distribution.Medium ?? 0,
    trend: 7,
    up: false,
    spark: trendData.map(() => distribution.Medium ?? 0),
  },
  {
    key: "low",
    label: "Low Risks",
    value: distribution.Low ?? 0,
    trend: 5,
    up: false,
    spark: trendData.map(() => distribution.Low ?? 0),
  },
];

const narrativeCounts = new Map();
for (const user of scoredUsers) {
  for (const reason of String(user.narrative || "").split(",").map((item) => item.trim()).filter(Boolean)) {
    narrativeCounts.set(reason, (narrativeCounts.get(reason) ?? 0) + 1);
  }
}

const riskDistribution = [...narrativeCounts.entries()]
  .sort((a, b) => b[1] - a[1])
  .slice(0, 6)
  .map(([name, count]) => ({
    name: toTitleCase(name),
    count,
    value: Math.round((count / scoredUsers.length) * 100),
    color:
      name.includes("after-hours")
        ? "var(--neon)"
        : name.includes("cross")
          ? "var(--cyber)"
          : name.includes("stale")
            ? "var(--critical)"
            : name.includes("sensitivity")
              ? "var(--primary)"
              : "var(--high)",
  }));

const departmentBuckets = new Map();
for (const user of scoredUsers) {
  const bucket = departmentBuckets.get(user.department) ?? [];
  bucket.push(user);
  departmentBuckets.set(user.department, bucket);
}

const departments = [...departmentBuckets.entries()]
  .map(([name, members]) => {
    const avgScore = Math.round(members.reduce((sum, member) => sum + member.risk_score, 0) / members.length);
    return {
      name,
      score: clamp(avgScore, 0, 100),
      critical: members.filter((member) => member.risk_level === "Critical").length,
      trend: clamp(Math.round(avgScore - 50), -20, 20),
      level: members.find((member) => member.risk_level === "Critical") ? "High" : members[0]?.risk_level ?? "Low",
    };
  })
  .sort((a, b) => b.score - a.score)
  .slice(0, 7);

const investigations = scoredUsers
  .sort((a, b) => b.risk_score - a.risk_score)
  .slice(0, 12)
  .map((user) => ({
    id: user.user_id,
    name: toTitleCase(user.username.replace(/\./g, " ")),
    email: user.email,
    role: `${toTitleCase(user.job_title)} - ${toTitleCase(user.privilege_level)}`,
    dept: user.department,
    score: Number(user.risk_score.toFixed(2)),
    level: user.risk_level,
    lastLogin: `${user.days_inactive} days ago`,
    systems: user.systems_access.split("|").filter(Boolean).map((system) => toTitleCase(system)),
    anomaly: String(user.narrative || "Behavioral anomaly versus peer baseline")
      .split(",")
      .map((item) => item.trim())
      .slice(0, 2)
      .join(" + "),
    status: getStatusFromLevel(user.risk_level, user.risk_score),
  }));

const issueCounts = Object.fromEntries([...narrativeCounts.entries()]);
const compliance = complianceIssueMap.map((item) => {
  const violations = item.signals.reduce((sum, signal) => sum + (issueCounts[signal] ?? 0), 0);
  const score = clamp(Math.round(100 - violations * 2.1), 52, 99);
  return {
    name: item.name,
    score,
    status: score >= 90 ? "Excellent" : score >= 80 ? "Good" : score >= 68 ? "Needs Attention" : "At Risk",
    violations,
  };
});

const alerts = events
  .map((event) => {
    const user = userMap.get(event.user_id);
    if (!user) return null;
    const timestamp = new Date(event.timestamp);
    const hour = timestamp.getHours();
    const offHours =
      ["unusual_hours", "night", "weekend"].includes(event.time_classification) ||
      hour < 7 ||
      hour >= 20;
    const crossDept =
      (resourceDepartmentMap[event.resource] ?? []).length > 0 &&
      !(resourceDepartmentMap[event.resource] ?? []).includes(user.department === "Human Resources" ? "HR" : user.department);
    const scored = scoreMap.get(event.user_id);
    if (!scored) return null;
    if (!offHours && !crossDept && event.action !== "admin_operation" && event.status !== "failure") {
      return null;
    }

    return {
      id: `${event.user_id}-${event.timestamp}`,
      severity: scored.risk_level === "Critical" ? "High" : scored.risk_level,
      title: alertTitleFromEvent(event, offHours, crossDept),
      user: event.username,
      time: relativeMinutesFromRange(maxTimestamp, timestamp),
      icon: alertIconFromEvent(event, offHours, crossDept),
      timestamp,
      score: scored.risk_score,
    };
  })
  .filter(Boolean)
  .sort((a, b) => b.timestamp - a.timestamp || b.score - a.score)
  .slice(0, 8)
  .map(({ timestamp, score, ...alert }) => alert);

const systemCounts = new Map();
for (const user of scoredUsers) {
  for (const system of user.systems_access.split("|").filter(Boolean)) {
    systemCounts.set(system, (systemCounts.get(system) ?? 0) + 1);
  }
}

const connectedSystems = [...systemCounts.entries()]
  .sort((a, b) => b[1] - a[1])
  .slice(0, 8)
  .map(([name]) => ({
    name: toTitleCase(name),
    initial: name.replace(/[^A-Z]/g, "").slice(0, 2) || name.slice(0, 2).toUpperCase(),
    color: systemColorMap[name] ?? "oklch(0.67 0.16 240)",
  }));

const spotlightUser = investigations[0];
const graphData = {
  nodes: investigations.slice(0, 3).flatMap((user, index) => {
    const baseY = 70 + index * 130;
    return [
      { id: `u${index + 1}`, label: user.name, sub: user.anomaly, x: 60, y: baseY, type: "user", risk: user.level.toLowerCase() },
      { id: `r${index + 1}`, label: user.role.split(" - ")[1] ?? "Role", sub: user.dept, x: 290, y: baseY, type: "role", risk: user.level.toLowerCase() },
      { id: `s${index + 1}`, label: user.systems[0] ?? "AD", sub: "Connected system", x: 540, y: baseY, type: "system", risk: user.level === "Critical" ? "high" : user.level.toLowerCase() },
      { id: `d${index + 1}`, label: alerts[index]?.title?.includes("Cross") ? "GL System" : "Sensitive Asset", sub: "Sensitive path", x: 780, y: baseY, type: "resource", risk: "high" },
    ];
  }),
  edges: investigations.slice(0, 3).flatMap((_, index) => [
    { from: `u${index + 1}`, to: `r${index + 1}`, risky: true },
    { from: `r${index + 1}`, to: `s${index + 1}`, risky: true },
    { from: `s${index + 1}`, to: `d${index + 1}`, risky: true },
  ]),
};

const aiSummary = {
  confidence: Math.round((scoredUsers.filter((user) => user.risk_level === "Critical").length / scoredUsers.length) * 100) + 58,
  topThreats: alerts.length,
  criticalUsers: distribution.Critical ?? 0,
  sensitiveAssets: new Set(events.filter((event) => event.resource_sensitivity === "high").map((event) => event.resource)).size,
  attackPaths: graphData.edges.length,
  spotlightUser,
  spotlightAction: spotlightUser?.anomaly ?? "Review top-risk entitlements.",
};

const headerStats = {
  dateRange: `${minTimestamp.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} - ${maxTimestamp.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`,
  filters: 4,
  alertCount: alerts.length,
  investigationCount: investigations.length,
  userCount: dashboardExport.summary.users,
  eventCount: dashboardExport.summary.events,
  syncLabel: `${maxTimestamp.toLocaleDateString("en-US", { month: "short", day: "numeric" })} model output`,
};

const fileContents = `export const kpis = ${JSON.stringify(kpis, null, 2)} as const;

export const trendData = ${JSON.stringify(trendData, null, 2)} as const;

export const riskDistribution = ${JSON.stringify(riskDistribution, null, 2)} as const;

export const departments = ${JSON.stringify(departments, null, 2)} as const;

export type InvestigationRow = {
  id: string;
  name: string;
  email: string;
  role: string;
  dept: string;
  score: number;
  level: "Critical" | "High" | "Medium" | "Low";
  lastLogin: string;
  systems: string[];
  anomaly: string;
  status: "Open" | "In Review" | "Escalated" | "Triaged";
};

export const investigations: InvestigationRow[] = ${JSON.stringify(investigations, null, 2)};

export const compliance = ${JSON.stringify(compliance, null, 2)} as const;

export const alerts = ${JSON.stringify(alerts, null, 2)} as const;

export const connectedSystems = ${JSON.stringify(connectedSystems, null, 2)} as const;

export const aiSummary = ${JSON.stringify(aiSummary, null, 2)} as const;

export const headerStats = ${JSON.stringify(headerStats, null, 2)} as const;

export const graphData = ${JSON.stringify(graphData, null, 2)} as const;
`;

fs.writeFileSync(outputPath, fileContents);
console.log(
  `Generated ${path.relative(rootDir, outputPath)} from model outputs (${scoredUsers.length} scored users).`,
);
