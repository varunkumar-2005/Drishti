import { motion } from "framer-motion";
import { User, Crown, Cloud, Database, ZoomIn, ZoomOut, Maximize2 } from "lucide-react";

type Node = { id: string; label: string; sub?: string; x: number; y: number; type: "user" | "role" | "system" | "resource"; risk?: "critical" | "high" | "medium" };
const nodes: Node[] = [
  { id: "u1", label: "John Smith", sub: "Stale 73d", x: 60, y: 60, type: "user", risk: "critical" },
  { id: "u2", label: "Alice Johnson", sub: "Finance Dir", x: 60, y: 200, type: "user", risk: "high" },
  { id: "u3", label: "svc_backup_01", sub: "Service", x: 60, y: 340, type: "user", risk: "high" },
  { id: "r1", label: "Global Admin", x: 290, y: 60, type: "role", risk: "critical" },
  { id: "r2", label: "Finance R/W", x: 290, y: 200, type: "role", risk: "high" },
  { id: "r3", label: "Backup Admin", x: 290, y: 340, type: "role", risk: "medium" },
  { id: "s1", label: "AWS Production", x: 540, y: 60, type: "system", risk: "critical" },
  { id: "s2", label: "Azure AD", x: 540, y: 200, type: "system", risk: "high" },
  { id: "s3", label: "Salesforce", x: 540, y: 340, type: "system" },
  { id: "d1", label: "Customer DB", x: 780, y: 120, type: "resource", risk: "critical" },
  { id: "d2", label: "Payroll Vault", x: 780, y: 260, type: "resource", risk: "high" },
];

const edges: { from: string; to: string; risky?: boolean }[] = [
  { from: "u1", to: "r1", risky: true },
  { from: "u2", to: "r2" },
  { from: "u3", to: "r3" },
  { from: "r1", to: "s1", risky: true },
  { from: "r1", to: "s2", risky: true },
  { from: "r2", to: "s3" },
  { from: "r2", to: "s2" },
  { from: "r3", to: "s1" },
  { from: "s1", to: "d1", risky: true },
  { from: "s2", to: "d2" },
  { from: "s3", to: "d2" },
];

const typeMeta = {
  user: { icon: User, color: "oklch(0.7 0.18 250)" },
  role: { icon: Crown, color: "var(--high)" },
  system: { icon: Cloud, color: "var(--neon)" },
  resource: { icon: Database, color: "var(--cyber)" },
} as const;

const riskColor = (r?: Node["risk"]) =>
  r === "critical" ? "var(--critical)" : r === "high" ? "var(--high)" : r === "medium" ? "var(--medium)" : "oklch(0.7 0.18 250)";

export function PrivilegeGraph() {
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  return (
    <div className="glass rounded-2xl p-5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display font-semibold text-[15px] tracking-tight">Privilege Graph</h3>
          <p className="text-[11.5px] text-muted-foreground mt-0.5">Identity → Role → System → Resource. Risky paths highlighted.</p>
        </div>
        <div className="flex items-center gap-1">
          <button className="w-8 h-8 rounded-md bg-white/[0.04] border border-border/60 hover:bg-white/[0.08] grid place-items-center"><ZoomIn className="w-4 h-4" /></button>
          <button className="w-8 h-8 rounded-md bg-white/[0.04] border border-border/60 hover:bg-white/[0.08] grid place-items-center"><ZoomOut className="w-4 h-4" /></button>
          <button className="w-8 h-8 rounded-md bg-white/[0.04] border border-border/60 hover:bg-white/[0.08] grid place-items-center"><Maximize2 className="w-4 h-4" /></button>
        </div>
      </div>

      <div className="relative flex-1 grid-bg rounded-xl border border-border/40 overflow-hidden min-h-[440px]">
        <svg viewBox="0 0 900 420" className="absolute inset-0 w-full h-full">
          <defs>
            <linearGradient id="edge-normal" x1="0" x2="1">
              <stop offset="0" stopColor="oklch(0.7 0.18 250 / 60%)" />
              <stop offset="1" stopColor="oklch(0.62 0.22 290 / 30%)" />
            </linearGradient>
            <linearGradient id="edge-risky" x1="0" x2="1">
              <stop offset="0" stopColor="oklch(0.65 0.25 22 / 90%)" />
              <stop offset="1" stopColor="oklch(0.72 0.2 50 / 70%)" />
            </linearGradient>
          </defs>
          {edges.map((e, i) => {
            const a = byId[e.from], b = byId[e.to];
            const mx = (a.x + b.x) / 2;
            const d = `M ${a.x + 40} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x - 40} ${b.y}`;
            return (
              <motion.path
                key={i} d={d} fill="none"
                stroke={e.risky ? "url(#edge-risky)" : "url(#edge-normal)"}
                strokeWidth={e.risky ? 2.4 : 1.4}
                strokeDasharray={e.risky ? "0" : "4 4"}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.2, delay: i * 0.05 }}
              />
            );
          })}
        </svg>

        {nodes.map((n, i) => {
          const meta = typeMeta[n.type];
          const Icon = meta.icon;
          const c = riskColor(n.risk);
          return (
            <motion.div
              key={n.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.15 + i * 0.04, type: "spring", stiffness: 280, damping: 20 }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${(n.x / 900) * 100}%`, top: `${(n.y / 420) * 100}%` }}
            >
              <div className="relative">
                {n.risk === "critical" && <div className="absolute -inset-1.5 rounded-2xl blur-md opacity-60" style={{ background: c }} />}
                <div className="relative glass-strong rounded-xl px-2.5 py-2 flex items-center gap-2 min-w-[120px]" style={{ boxShadow: `inset 0 0 0 1px color-mix(in oklab, ${c} 55%, transparent)` }}>
                  <div className="w-7 h-7 rounded-md grid place-items-center" style={{ background: `color-mix(in oklab, ${c} 20%, transparent)` }}>
                    <Icon className="w-3.5 h-3.5" style={{ color: c }} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-semibold leading-tight truncate">{n.label}</div>
                    {n.sub && <div className="text-[9.5px] text-muted-foreground leading-tight">{n.sub}</div>}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}

        <div className="absolute bottom-3 left-3 glass-strong rounded-lg px-3 py-2 text-[10.5px] flex items-center gap-3">
          {Object.entries(typeMeta).map(([k, m]) => (
            <div key={k} className="flex items-center gap-1.5 capitalize text-muted-foreground">
              <span className="w-2 h-2 rounded-full" style={{ background: m.color }} /> {k}
            </div>
          ))}
          <div className="flex items-center gap-1.5 text-[var(--critical)]">
            <span className="w-3 h-[2px] rounded-full" style={{ background: "var(--critical)" }} /> Risky Path
          </div>
        </div>
      </div>
    </div>
  );
}
