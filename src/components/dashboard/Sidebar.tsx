import { motion } from "framer-motion";
import {
  LayoutDashboard, BarChart3, Search, Users, Network, ShieldCheck,
  Bell, Wrench, Sparkles, Settings, Shield, ChevronDown,
} from "lucide-react";
import { useState } from "react";
import { connectedSystems } from "@/lib/dashboard-data";

const nav = [
  { icon: LayoutDashboard, label: "Executive Overview", badge: null, target: "section-overview" },
  { icon: BarChart3, label: "Risk Analytics", badge: null, target: "section-analytics" },
  { icon: Search, label: "Investigations", badge: "32", target: "section-investigations" },
  { icon: Users, label: "User Intelligence", badge: null, target: "section-investigations" },
  { icon: Network, label: "Privilege Graph", badge: null, target: "section-graph" },
  { icon: ShieldCheck, label: "Compliance Center", badge: null, target: "section-compliance" },
  { icon: Bell, label: "Alerts", badge: "12", target: "section-overview" },
  { icon: Wrench, label: "Remediation Hub", badge: null, target: "section-investigations" },
  { icon: Sparkles, label: "AI Assistant", badge: "AI", target: "section-overview" },
  { icon: Settings, label: "Settings", badge: null, target: "section-overview" },
];

export function Sidebar() {
  const [active, setActive] = useState(0);
  return (
    <aside className="w-[280px] shrink-0 h-screen sticky top-0 glass-strong border-r border-border/60 flex flex-col">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 rounded-xl blur-lg" style={{ background: "var(--gradient-primary)", opacity: 0.6 }} />
            <div className="relative w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
              <Shield className="w-6 h-6 text-white" strokeWidth={2.4} />
            </div>
          </div>
          <div>
            <div className="font-display font-bold text-[17px] leading-tight tracking-tight">
              IdentityGuard <span className="text-gradient">AI</span>
            </div>
            <div className="text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground mt-0.5">
              Identity Threat Intel
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {nav.map((item, i) => {
          const Icon = item.icon;
          const isActive = i === active;
          return (
            <button
              key={item.label}
              onClick={() => {
                setActive(i);
                document.getElementById(item.target)?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="relative w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group"
            >
              {isActive && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute inset-0 rounded-lg"
                  style={{ background: "linear-gradient(90deg, oklch(0.7 0.18 250 / 18%), oklch(0.62 0.22 290 / 8%))", boxShadow: "inset 0 0 0 1px oklch(0.7 0.18 250 / 35%)" }}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              {isActive && <div className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full" style={{ background: "var(--gradient-primary)", boxShadow: "var(--glow-primary)" }} />}
              <Icon className={`relative w-[18px] h-[18px] transition-colors ${isActive ? "text-primary" : "group-hover:text-foreground"}`} />
              <span className={`relative flex-1 text-left ${isActive ? "text-foreground" : ""}`}>{item.label}</span>
              {item.badge && (
                <span className={`relative text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${
                  item.badge === "AI"
                    ? "text-white"
                    : "bg-primary/15 text-primary"
                }`} style={item.badge === "AI" ? { background: "var(--gradient-primary)" } : undefined}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        {/* Connected systems */}
        <div className="pt-6 pb-2 px-3 text-[10px] uppercase tracking-[0.16em] text-muted-foreground/70 font-semibold">
          Connected Systems
        </div>
        <div className="space-y-0.5">
          {connectedSystems.map((s) => (
            <div key={s.name} className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/[0.03] transition-colors">
              <div className="w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-bold text-white" style={{ background: s.color }}>
                {s.initial}
              </div>
              <span className="flex-1 text-[13px] text-foreground/85">{s.name}</span>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--low)] pulse-dot" />
                <span className="text-[10.5px] text-[var(--low)] font-medium">Live</span>
              </div>
            </div>
          ))}
        </div>
      </nav>

      {/* User */}
      <div className="p-3 border-t border-border/50">
        <button className="w-full flex items-center gap-3 px-2.5 py-2 rounded-lg hover:bg-white/[0.04] transition-colors">
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold text-white" style={{ background: "var(--gradient-primary)" }}>SA</div>
          <div className="flex-1 text-left">
            <div className="text-sm font-semibold">Security Analyst</div>
            <div className="text-[11px] text-muted-foreground">admin@acme.com</div>
          </div>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>
    </aside>
  );
}
