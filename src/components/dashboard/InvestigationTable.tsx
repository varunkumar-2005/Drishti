import { motion } from "framer-motion";
import { investigations, type InvestigationRow } from "@/lib/dashboard-data";
import { ChevronDown, Search, ArrowRight, ArrowUpDown } from "lucide-react";
import { useMemo, useState } from "react";

const tabs = [
  { key: "all", label: "All" },
  { key: "Critical", label: "Critical" },
  { key: "High", label: "High" },
  { key: "Medium", label: "Medium" },
  { key: "Low", label: "Low" },
] as const;

const sysColors: Record<string, string> = {
  "Azure AD": "oklch(0.65 0.18 240)",
  "AWS IAM": "oklch(0.75 0.18 60)",
  "GCP IAM": "oklch(0.68 0.18 25)",
  Okta: "oklch(0.65 0.18 220)",
  Salesforce: "oklch(0.7 0.18 230)",
  ServiceNow: "oklch(0.7 0.18 160)",
  Workday: "oklch(0.7 0.18 30)",
};

function ScoreRing({ score, level }: { score: number; level: InvestigationRow["level"] }) {
  const color = level === "Critical" ? "var(--critical)" : level === "High" ? "var(--high)" : level === "Medium" ? "var(--medium)" : "var(--low)";
  const r = 18, c = 2 * Math.PI * r;
  const dash = (score / 100) * c;
  return (
    <div className="flex items-center gap-2.5">
      <div className="relative w-11 h-11">
        <svg viewBox="0 0 44 44" className="w-full h-full -rotate-90">
          <circle cx="22" cy="22" r={r} stroke="oklch(1 0 0 / 8%)" strokeWidth="3" fill="none" />
          <motion.circle
            cx="22" cy="22" r={r}
            stroke={color} strokeWidth="3" fill="none" strokeLinecap="round"
            strokeDasharray={`${dash} ${c}`}
            initial={{ strokeDasharray: `0 ${c}` }}
            animate={{ strokeDasharray: `${dash} ${c}` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 grid place-items-center text-[12px] font-bold tabular-nums">{score}</div>
      </div>
      <span className="text-[12px] font-semibold" style={{ color }}>{level}</span>
    </div>
  );
}

function StatusBadge({ status }: { status: InvestigationRow["status"] }) {
  const map = {
    Open: { c: "var(--high)" }, "In Review": { c: "var(--neon)" }, Escalated: { c: "var(--critical)" }, Triaged: { c: "var(--low)" },
  } as const;
  const c = map[status].c;
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-0.5 rounded-md" style={{ background: `color-mix(in oklab, ${c} 14%, transparent)`, color: c }}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: c }} /> {status}
    </span>
  );
}

export function InvestigationTable() {
  const [tab, setTab] = useState<typeof tabs[number]["key"]>("all");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    return investigations.filter((r) => {
      if (tab !== "all" && r.level !== tab) return false;
      if (q && !(`${r.name} ${r.email} ${r.role} ${r.dept}`.toLowerCase().includes(q.toLowerCase()))) return false;
      return true;
    });
  }, [tab, q]);

  const counts = {
    all: investigations.length,
    Critical: investigations.filter((r) => r.level === "Critical").length,
    High: investigations.filter((r) => r.level === "High").length,
    Medium: investigations.filter((r) => r.level === "Medium").length,
    Low: investigations.filter((r) => r.level === "Low").length,
  } as const;

  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="p-5 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h3 className="font-display font-semibold text-[15px] tracking-tight">Investigation Queue</h3>
          <p className="text-[11.5px] text-muted-foreground mt-0.5">Top risks requiring analyst attention</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search users…" className="h-8 pl-8 pr-3 rounded-md bg-white/[0.04] border border-border/60 text-[12px] focus:outline-none focus:border-primary/60 w-48" />
          </div>
          <button className="h-8 px-3 rounded-md text-[12px] font-semibold text-white flex items-center gap-1.5" style={{ background: "var(--gradient-primary)" }}>
            View All Investigations <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="px-5 flex items-center gap-1 border-b border-border/50">
        {tabs.map((t) => {
          const active = t.key === tab;
          return (
            <button key={t.key} onClick={() => setTab(t.key)} className={`relative text-[12.5px] font-medium px-3 py-2.5 transition-colors ${active ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {t.label} <span className="text-muted-foreground/70">({counts[t.key]})</span>
              {active && <motion.div layoutId="tab-indicator" className="absolute left-0 right-0 -bottom-px h-[2px] rounded-full" style={{ background: "var(--gradient-primary)" }} />}
            </button>
          );
        })}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-[10.5px] uppercase tracking-[0.12em] text-muted-foreground/80">
              {["User","Role / Dept","Risk Score","Risk Reason","Systems","Last Login","Status","Action"].map((h) => (
                <th key={h} className="text-left font-semibold px-5 py-3">
                  <span className="inline-flex items-center gap-1 cursor-pointer hover:text-foreground">{h} <ArrowUpDown className="w-3 h-3 opacity-50" /></span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((r, i) => (
              <motion.tr
                key={r.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="border-t border-border/40 hover:bg-white/[0.02] transition-colors"
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full grid place-items-center text-[12px] font-semibold text-white" style={{ background: `linear-gradient(135deg, oklch(0.6 0.18 ${(i * 47) % 360}), oklch(0.5 0.2 ${(i * 47 + 60) % 360}))` }}>
                      {r.name.split(" ").map(n => n[0]).slice(0,2).join("")}
                    </div>
                    <div>
                      <div className="font-semibold text-[13px]">{r.name}</div>
                      <div className="text-[11px] text-muted-foreground">{r.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <div className="text-[12.5px]">{r.role}</div>
                  <div className="text-[11px] text-muted-foreground">{r.dept}</div>
                </td>
                <td className="px-5 py-3.5"><ScoreRing score={r.score} level={r.level} /></td>
                <td className="px-5 py-3.5 max-w-[220px]"><div className="text-[12.5px] text-foreground/90">{r.anomaly}</div></td>
                <td className="px-5 py-3.5">
                  <div className="flex -space-x-1.5">
                    {r.systems.map((s) => (
                      <div key={s} title={s} className="w-7 h-7 rounded-md grid place-items-center text-[9.5px] font-bold text-white border-2 border-[oklch(0.21_0.025_260)]" style={{ background: sysColors[s] ?? "oklch(0.5 0.05 260)" }}>
                        {s.split(" ").map(w => w[0]).join("").slice(0,2)}
                      </div>
                    ))}
                  </div>
                </td>
                <td className="px-5 py-3.5 text-[12px] text-muted-foreground">{r.lastLogin}</td>
                <td className="px-5 py-3.5"><StatusBadge status={r.status} /></td>
                <td className="px-5 py-3.5">
                  <button className="h-8 px-3 rounded-md bg-white/[0.05] border border-border/60 hover:border-primary/60 hover:bg-primary/10 text-[12px] font-medium flex items-center gap-1.5">
                    Investigate <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-4 border-t border-border/40 flex items-center justify-between text-[12px] text-muted-foreground">
        <span>Showing {filtered.length} of {investigations.length}</span>
        <div className="flex items-center gap-1">
          <button className="px-2.5 py-1 rounded-md hover:bg-white/[0.05]">Prev</button>
          <button className="px-2.5 py-1 rounded-md bg-white/[0.06] text-foreground">1</button>
          <button className="px-2.5 py-1 rounded-md hover:bg-white/[0.05]">2</button>
          <button className="px-2.5 py-1 rounded-md hover:bg-white/[0.05]">3</button>
          <button className="px-2.5 py-1 rounded-md hover:bg-white/[0.05]">Next</button>
        </div>
      </div>
    </div>
  );
}
