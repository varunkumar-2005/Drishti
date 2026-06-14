import { motion } from "framer-motion";
import { Sparkles, Globe2, Key, Download, Moon, Shuffle, TrendingUp, UserX, ShieldOff, KeyRound, Ticket, MailWarning, AlertTriangle, ShieldAlert } from "lucide-react";
import { alerts, aiSummary, headerStats } from "@/lib/dashboard-data";

const alertIcons: Record<string, any> = {
  globe: Globe2,
  key: Key,
  download: Download,
  moon: Moon,
  shuffle: Shuffle,
  "trending-up": TrendingUp,
  "shield-alert": ShieldAlert,
};

const sevColor = (s: string) => s === "Critical" ? "var(--critical)" : s === "High" ? "var(--high)" : "var(--medium)";

export function RightPanel() {
  const spotlight = aiSummary.spotlightUser;

  return (
    <aside className="w-[380px] shrink-0 h-screen sticky top-0 overflow-y-auto border-l border-border/50 bg-[oklch(0.18_0.025_260_/_55%)] backdrop-blur-xl">
      <div className="p-5 space-y-5">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative rounded-2xl p-5 overflow-hidden"
          style={{ background: "linear-gradient(135deg, oklch(0.28 0.1 270 / 80%), oklch(0.2 0.05 250 / 90%))", border: "1px solid oklch(0.7 0.18 250 / 30%)" }}
        >
          <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full blur-3xl opacity-40" style={{ background: "var(--gradient-primary)" }} />
          <div className="relative">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg grid place-items-center" style={{ background: "var(--gradient-primary)" }}>
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-primary">AI Risk Intelligence</div>
              <span className="ml-auto text-[10px] font-mono text-muted-foreground">{aiSummary.confidence}% conf.</span>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-3">
              {[
                { label: "Top Threats", value: String(aiSummary.topThreats) },
                { label: "Critical Users", value: String(aiSummary.criticalUsers) },
                { label: "Sensitive Assets", value: String(aiSummary.sensitiveAssets) },
                { label: "Attack Paths", value: String(aiSummary.attackPaths) },
              ].map((s) => (
                <div key={s.label} className="rounded-lg bg-white/[0.04] border border-white/[0.06] px-3 py-2">
                  <div className="font-display text-xl font-bold tabular-nums">{s.value}</div>
                  <div className="text-[10px] text-muted-foreground leading-tight mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-black/30 border border-white/[0.06] p-3 text-[12px] leading-relaxed">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-[var(--critical)] mt-0.5 shrink-0" />
                <div>
                  <span className="font-semibold">{spotlight.name}</span> is the top-risk identity with a <span className="text-[var(--critical)] font-semibold">{spotlight.level.toLowerCase()}</span> posture score of <span className="font-mono">{spotlight.score}</span>.
                  <div className="text-muted-foreground mt-1">{spotlight.anomaly}. Recommended: review entitlements, validate business need, then revoke stale access.</div>
                </div>
              </div>
              <button className="mt-3 w-full h-8 rounded-md text-[12px] font-semibold text-white" style={{ background: "var(--gradient-primary)" }}>
                Apply Recommendation
              </button>
            </div>
          </div>
        </motion.div>

        <div className="rounded-2xl glass p-5">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-display font-semibold text-[14px]">Recent Alerts</h4>
            <button className="text-[11.5px] text-primary hover:underline">View All</button>
          </div>
          <div className="space-y-2">
            {alerts.map((a, i) => {
              const Icon = alertIcons[a.icon] ?? AlertTriangle;
              const c = sevColor(a.severity);
              return (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-white/[0.03] transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg grid place-items-center shrink-0" style={{ background: `color-mix(in oklab, ${c} 16%, transparent)`, boxShadow: `inset 0 0 0 1px color-mix(in oklab, ${c} 35%, transparent)` }}>
                    <Icon className="w-4 h-4" style={{ color: c }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-[12.5px] font-semibold truncate">{a.title}</div>
                      <span className="text-[10px] text-muted-foreground shrink-0">{a.time}</span>
                    </div>
                    <div className="text-[11px] text-muted-foreground truncate">{a.user}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl glass p-5">
          <h4 className="font-display font-semibold text-[14px] mb-1">Remediation Center</h4>
          <p className="text-[11px] text-muted-foreground mb-3">Model-guided actions for the current highest-risk identity</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { icon: UserX, label: "Disable Account", c: "var(--critical)" },
              { icon: ShieldOff, label: "Remove Admin", c: "var(--high)" },
              { icon: KeyRound, label: "Rotate Creds", c: "var(--medium)" },
              { icon: Ticket, label: "Create Ticket", c: "var(--neon)" },
              { icon: MailWarning, label: "Notify Manager", c: "var(--cyber)" },
              { icon: Sparkles, label: "AI Playbook", c: "oklch(0.7 0.18 250)" },
            ].map((a) => {
              const Icon = a.icon;
              return (
                <button key={a.label} className="rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-border/60 hover:border-white/15 p-3 text-left transition-all group">
                  <Icon className="w-4 h-4 mb-2 transition-transform group-hover:scale-110" style={{ color: a.c }} />
                  <div className="text-[11.5px] font-semibold leading-tight">{a.label}</div>
                </button>
              );
            })}
          </div>
          <div className="mt-3 rounded-lg bg-black/25 border border-white/[0.05] p-2.5 text-[11px] text-muted-foreground">
            <span className="text-foreground font-semibold">Impact preview:</span> Affects 1 identity, references {spotlight.systems.length} systems, and is grounded in {headerStats.eventCount.toLocaleString()} events.
          </div>
        </div>
      </div>
    </aside>
  );
}
