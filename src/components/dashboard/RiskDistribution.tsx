import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { riskDistribution } from "@/lib/dashboard-data";

export function RiskDistribution() {
  const total = riskDistribution.reduce((s, r) => s + r.count, 0);
  return (
    <div className="glass rounded-2xl p-5 h-full flex flex-col">
      <div className="mb-4">
        <h3 className="font-display font-semibold text-[15px] tracking-tight">Identity Risk Distribution</h3>
        <p className="text-[11.5px] text-muted-foreground mt-0.5">Breakdown by anomaly category</p>
      </div>

      <div className="flex-1 flex items-center gap-3">
        <div className="relative w-[180px] h-[180px] shrink-0">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={riskDistribution}
                dataKey="value"
                innerRadius={56}
                outerRadius={82}
                paddingAngle={2}
                stroke="oklch(0.18 0.02 260)"
                strokeWidth={2}
              >
                {riskDistribution.map((e, i) => (
                  <Cell key={i} fill={e.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: "oklch(0.2 0.03 260 / 90%)", border: "1px solid oklch(1 0 0 / 10%)", borderRadius: 10, fontSize: 12 }}
                itemStyle={{ color: "oklch(0.97 0.01 250)" }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <div className="font-display font-bold text-2xl tabular-nums">{total.toLocaleString()}</div>
            <div className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground mt-0.5">Total Risks</div>
          </div>
        </div>

        <div className="flex-1 space-y-1.5 min-w-0">
          {riskDistribution.map((r) => (
            <div key={r.name} className="flex items-center gap-2.5 text-[12.5px] group">
              <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: r.color }} />
              <span className="flex-1 text-foreground/90 truncate">{r.name}</span>
              <span className="font-semibold tabular-nums">{r.value}%</span>
              <span className="text-[10.5px] text-muted-foreground tabular-nums w-10 text-right">({r.count})</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
