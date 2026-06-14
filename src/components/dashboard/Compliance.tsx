import { motion } from "framer-motion";
import { compliance } from "@/lib/dashboard-data";

const statusColor = (s: string) =>
  s === "Excellent" ? "var(--low)" : s === "Good" ? "var(--low)" : s === "Needs Attention" ? "var(--high)" : "var(--critical)";

export function Compliance() {
  return (
    <div className="glass rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display font-semibold text-[15px] tracking-tight">Compliance Posture</h3>
          <p className="text-[11.5px] text-muted-foreground mt-0.5">Live controls coverage across frameworks</p>
        </div>
        <button className="text-[11.5px] text-primary hover:underline">View Report</button>
      </div>
      <div className="space-y-4">
        {compliance.map((c, i) => {
          const color = statusColor(c.status);
          return (
            <div key={c.name}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="text-[12.5px] font-medium">{c.name}</div>
                <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-md" style={{ background: `color-mix(in oklab, ${color} 16%, transparent)`, color }}>{c.status}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }} animate={{ width: `${c.score}%` }}
                    transition={{ delay: 0.1 + i * 0.06, duration: 0.9, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${color}, color-mix(in oklab, ${color} 60%, white))` }}
                  />
                </div>
                <div className="text-[12.5px] font-bold tabular-nums w-10 text-right">{c.score}%</div>
              </div>
              <div className="text-[10.5px] text-muted-foreground mt-1">{c.violations} open violations</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
