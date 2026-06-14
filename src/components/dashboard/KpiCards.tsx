import { motion } from "framer-motion";
import { ShieldAlert, ShieldX, ShieldQuestion, ShieldCheck, ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { kpis } from "@/lib/dashboard-data";

const meta = {
  critical: { icon: ShieldX, color: "var(--critical)", gradient: "var(--gradient-critical)", label: "CRITICAL RISKS" },
  high: { icon: ShieldAlert, color: "var(--high)", gradient: "var(--gradient-high)", label: "HIGH RISKS" },
  medium: { icon: ShieldQuestion, color: "var(--medium)", gradient: "var(--gradient-medium)", label: "MEDIUM RISKS" },
  low: { icon: ShieldCheck, color: "var(--low)", gradient: "var(--gradient-low)", label: "LOW RISKS" },
} as const;

export function KpiCards() {
  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
      {kpis.map((k, i) => {
        const m = meta[k.key as keyof typeof meta];
        const Icon = m.icon;
        const data = k.spark.map((v, idx) => ({ idx, v }));
        const TrendIcon = k.up ? ArrowUpRight : ArrowDownRight;
        const trendBad = k.key === "critical" || k.key === "high" ? k.up : !k.up;
        return (
          <motion.div
            key={k.key}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07, duration: 0.5, ease: [0.21, 0.8, 0.3, 1] }}
            whileHover={{ y: -3 }}
            className="glass rounded-2xl p-5 relative overflow-hidden group"
          >
            <div
              className="absolute -top-16 -right-16 w-44 h-44 rounded-full opacity-25 blur-3xl group-hover:opacity-40 transition-opacity"
              style={{ background: m.gradient }}
            />
            <div className="relative flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl grid place-items-center relative" style={{ background: `color-mix(in oklab, ${m.color} 18%, transparent)` }}>
                  <div className="absolute inset-0 rounded-xl" style={{ boxShadow: `inset 0 0 0 1px color-mix(in oklab, ${m.color} 45%, transparent)` }} />
                  <Icon className="w-5 h-5" style={{ color: m.color }} />
                </div>
                <div className="text-[10.5px] uppercase tracking-[0.14em] font-semibold text-muted-foreground">{m.label}</div>
              </div>
            </div>

            <div className="relative mt-4 flex items-end justify-between gap-3">
              <div>
                <div className="font-display font-bold text-[40px] leading-none tracking-tight tabular-nums">
                  {k.value.toLocaleString()}
                </div>
                <div className="mt-2 flex items-center gap-1.5 text-[12px] font-medium">
                  <span className="inline-flex items-center gap-0.5" style={{ color: trendBad ? "var(--critical)" : "var(--low)" }}>
                    <TrendIcon className="w-3.5 h-3.5" />
                    {k.trend}%
                  </span>
                  <span className="text-muted-foreground">from last 30 days</span>
                </div>
              </div>
              <div className="h-14 w-28 -mb-1 -mr-2">
                <ResponsiveContainer>
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id={`sp-${k.key}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={m.color} stopOpacity={0.7} />
                        <stop offset="100%" stopColor={m.color} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="v" stroke={m.color} strokeWidth={2} fill={`url(#sp-${k.key})`} isAnimationActive />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
