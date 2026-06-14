import { Building2, Code2, Settings2, TrendingUp, TrendingDown, Briefcase, Scale, Users2, Wrench } from "lucide-react";
import { departments } from "@/lib/dashboard-data";
import { motion } from "framer-motion";

const icons: Record<string, any> = {
  Finance: Briefcase, Engineering: Code2, "IT Operations": Settings2, Sales: TrendingUp,
  Operations: Wrench, Legal: Scale, "Human Resources": Users2,
};

const levelColor = (l: string) =>
  l === "Critical" ? "var(--critical)" : l === "High" ? "var(--high)" : l === "Medium" ? "var(--medium)" : "var(--low)";

export function DepartmentHeatmap() {
  return (
    <div className="glass rounded-2xl p-5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display font-semibold text-[15px] tracking-tight">Top Risky Departments</h3>
          <p className="text-[11.5px] text-muted-foreground mt-0.5">Aggregate risk by org unit</p>
        </div>
        <button className="text-[11.5px] text-primary hover:underline">View All</button>
      </div>
      <div className="flex-1 flex flex-col justify-between gap-1">
        {departments.map((d, i) => {
          const Icon = icons[d.name] ?? Building2;
          const color = levelColor(d.level);
          return (
            <div key={d.name} className="flex items-center gap-3 py-1.5">
              <div className="w-8 h-8 rounded-lg grid place-items-center" style={{ background: `color-mix(in oklab, ${color} 16%, transparent)` }}>
                <Icon className="w-4 h-4" style={{ color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="font-medium">{d.name}</span>
                  <span className="text-[11px] text-muted-foreground">{d.critical} critical</span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-white/[0.05] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${d.score}%` }}
                    transition={{ delay: 0.1 + i * 0.05, duration: 0.8, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${color}, color-mix(in oklab, ${color} 60%, white))` }}
                  />
                </div>
              </div>
              <div className="text-right min-w-[58px]">
                <div className="text-[13px] font-bold tabular-nums">{d.score}%</div>
                <div className="text-[10px] flex items-center justify-end gap-0.5" style={{ color }}>
                  {d.trend > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {Math.abs(d.trend)}%
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
