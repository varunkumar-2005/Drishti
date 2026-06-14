import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { trendData } from "@/lib/dashboard-data";
import { ChevronDown } from "lucide-react";

const series = [
  { key: "critical", color: "var(--critical)", label: "Critical" },
  { key: "high", color: "var(--high)", label: "High" },
  { key: "medium", color: "var(--medium)", label: "Medium" },
  { key: "low", color: "var(--low)", label: "Low" },
];

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-strong rounded-xl px-3.5 py-2.5 text-xs space-y-1.5 shadow-2xl">
      <div className="font-semibold text-foreground">{label}</div>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="capitalize text-muted-foreground">{p.dataKey}</span>
          <span className="ml-auto font-mono font-semibold text-foreground tabular-nums">{p.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}

export function RiskTrend() {
  return (
    <div className="glass rounded-2xl p-5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display font-semibold text-[15px] tracking-tight">Risk Trend</h3>
          <p className="text-[11.5px] text-muted-foreground mt-0.5">Detected identity risks over time</p>
        </div>
        <button className="text-xs flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white/[0.04] border border-border/60 hover:bg-white/[0.08]">
          Last 30 days <ChevronDown className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex items-center gap-4 mb-2 text-[11.5px]">
        {series.map((s) => (
          <div key={s.key} className="flex items-center gap-1.5 text-muted-foreground">
            <span className="w-2 h-2 rounded-full" style={{ background: s.color }} /> {s.label}
          </div>
        ))}
      </div>

      <div className="flex-1 min-h-[260px]">
        <ResponsiveContainer>
          <LineChart data={trendData} margin={{ top: 10, right: 10, left: -16, bottom: 0 }}>
            <CartesianGrid stroke="oklch(1 0 0 / 6%)" vertical={false} />
            <XAxis dataKey="date" tick={{ fill: "oklch(0.7 0.02 255)", fontSize: 11 }} tickLine={false} axisLine={false} interval={5} />
            <YAxis tick={{ fill: "oklch(0.7 0.02 255)", fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: "oklch(1 0 0 / 15%)", strokeWidth: 1 }} />
            {series.map((s) => (
              <Line
                key={s.key}
                type="monotone"
                dataKey={s.key}
                stroke={s.color}
                strokeWidth={2.2}
                dot={false}
                activeDot={{ r: 5, strokeWidth: 2, stroke: "oklch(0.18 0.02 260)" }}
                isAnimationActive
                animationDuration={900}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
