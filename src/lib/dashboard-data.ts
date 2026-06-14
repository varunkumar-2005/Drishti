export const kpis = [
  { key: "critical", label: "Critical Risks", value: 34, trend: 12, up: true, spark: [8,10,7,12,9,14,11,15,13,16,12,18,14,20,17] },
  { key: "high", label: "High Risks", value: 122, trend: 8, up: true, spark: [60,72,68,80,75,90,85,95,88,100,98,108,115,118,122] },
  { key: "medium", label: "Medium Risks", value: 589, trend: 5, up: false, spark: [620,610,605,600,598,595,592,590,588,587,589,585,587,588,589] },
  { key: "low", label: "Low Risks", value: 9806, trend: 10, up: false, spark: [10400,10300,10200,10150,10100,10050,10000,9950,9900,9870,9850,9830,9820,9810,9806] },
] as const;

export const trendData = Array.from({ length: 30 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - (29 - i));
  const date = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  return {
    date,
    critical: 30 + Math.round(Math.sin(i / 3) * 8 + i / 5),
    high: 90 + Math.round(Math.cos(i / 4) * 18 + i / 2),
    medium: 480 + Math.round(Math.sin(i / 2.5) * 60 + i * 3),
    low: 9200 + Math.round(Math.cos(i / 3) * 200 + i * 12),
  };
});

export const riskDistribution = [
  { name: "Stale Accounts", value: 28, count: 210, color: "var(--critical)" },
  { name: "Over-Privileged", value: 24, count: 184, color: "var(--high)" },
  { name: "Orphaned Accounts", value: 20, count: 152, color: "var(--medium)" },
  { name: "Suspicious Activity", value: 14, count: 105, color: "var(--neon)" },
  { name: "Privilege Escalation", value: 8, count: 61, color: "var(--cyber)" },
  { name: "Data Exfiltration", value: 6, count: 47, color: "var(--low)" },
];

export const departments = [
  { name: "Finance", score: 87, critical: 24, trend: 18, level: "Critical" },
  { name: "Engineering", score: 76, critical: 19, trend: 14, level: "High" },
  { name: "IT Operations", score: 68, critical: 15, trend: 11, level: "High" },
  { name: "Sales", score: 54, critical: 9, trend: 7, level: "Medium" },
  { name: "Operations", score: 47, critical: 6, trend: -3, level: "Medium" },
  { name: "Legal", score: 38, critical: 4, trend: -5, level: "Low" },
  { name: "Human Resources", score: 31, critical: 3, trend: 5, level: "Low" },
];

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

export const investigations: InvestigationRow[] = [
  { id: "u1", name: "John Smith", email: "john.smith@acme.com", role: "Global Administrator", dept: "IT Operations", score: 95, level: "Critical", lastLogin: "73 days ago", systems: ["Azure AD","AWS IAM","Salesforce"], anomaly: "Stale admin account with high privileges", status: "Open" },
  { id: "u2", name: "Alice Johnson", email: "alice.j@acme.com", role: "Finance Director", dept: "Finance", score: 91, level: "Critical", lastLogin: "1 day ago", systems: ["Okta","AWS IAM","ServiceNow"], anomaly: "Excessive privileges across multiple systems", status: "In Review" },
  { id: "u3", name: "svc_backup_01", email: "svc.backup@acme.com", role: "Service Account", dept: "Engineering", score: 88, level: "High", lastLogin: "2 days ago", systems: ["AWS IAM","Azure AD","GCP IAM"], anomaly: "Orphaned service account with broad access", status: "Escalated" },
  { id: "u4", name: "Robert Brown", email: "robert.b@acme.com", role: "Senior Engineer", dept: "Engineering", score: 82, level: "High", lastLogin: "1 day ago", systems: ["Azure AD","Okta","GCP IAM"], anomaly: "Unusual access pattern (after hours)", status: "Open" },
  { id: "u5", name: "Michael Lee", email: "michael.lee@acme.com", role: "Sales Manager", dept: "Sales", score: 75, level: "High", lastLogin: "5 hours ago", systems: ["Salesforce","ServiceNow","Okta"], anomaly: "Accessed sensitive data outside department", status: "Triaged" },
  { id: "u6", name: "Emma Davis", email: "emma.d@acme.com", role: "Data Analyst", dept: "Finance", score: 68, level: "Medium", lastLogin: "3 hours ago", systems: ["GCP IAM","Salesforce"], anomaly: "Bulk data export from finance reports", status: "Open" },
  { id: "u7", name: "Daniel Kim", email: "daniel.k@acme.com", role: "DevOps Engineer", dept: "Engineering", score: 64, level: "Medium", lastLogin: "12 hours ago", systems: ["AWS IAM","GCP IAM"], anomaly: "Created new IAM role with admin scope", status: "In Review" },
  { id: "u8", name: "Sarah Wilson", email: "sarah.w@acme.com", role: "HR Lead", dept: "Human Resources", score: 41, level: "Low", lastLogin: "30 mins ago", systems: ["Workday","Okta"], anomaly: "Multiple failed MFA attempts", status: "Triaged" },
];

export const compliance = [
  { name: "NIST AC-2 (Account Management)", score: 78, status: "Needs Attention", violations: 12 },
  { name: "GDPR Article 32 (Security Measures)", score: 85, status: "Good", violations: 4 },
  { name: "ISO 27001 A.9 (Access Control)", score: 82, status: "Good", violations: 6 },
  { name: "SOC 2 Type II (CC6.1)", score: 91, status: "Excellent", violations: 2 },
  { name: "HIPAA §164.308(a)(4)", score: 73, status: "Needs Attention", violations: 9 },
];

export const alerts = [
  { id: "a1", severity: "Critical", title: "Impossible travel detected", user: "alice.j@acme.com", time: "10m ago", icon: "globe" },
  { id: "a2", severity: "High", title: "Privileged role granted to new user", user: "mark.t@acme.com", time: "1h ago", icon: "key" },
  { id: "a3", severity: "High", title: "Bulk data download detected", user: "finance_app", time: "2h ago", icon: "download" },
  { id: "a4", severity: "Medium", title: "After-hours access — production DB", user: "robert.b@acme.com", time: "3h ago", icon: "moon" },
  { id: "a5", severity: "Medium", title: "Cross-department resource access", user: "emma.d@acme.com", time: "4h ago", icon: "shuffle" },
  { id: "a6", severity: "High", title: "Privilege escalation attempt", user: "daniel.k@acme.com", time: "6h ago", icon: "trending-up" },
] as const;

export const connectedSystems = [
  { name: "Azure AD", initial: "AZ", color: "oklch(0.65 0.18 240)" },
  { name: "AWS IAM", initial: "AW", color: "oklch(0.75 0.18 60)" },
  { name: "GCP IAM", initial: "GC", color: "oklch(0.68 0.18 25)" },
  { name: "Okta", initial: "OK", color: "oklch(0.65 0.18 220)" },
  { name: "Salesforce", initial: "SF", color: "oklch(0.7 0.18 230)" },
  { name: "ServiceNow", initial: "SN", color: "oklch(0.7 0.18 160)" },
  { name: "Active Directory", initial: "AD", color: "oklch(0.65 0.15 270)" },
];
