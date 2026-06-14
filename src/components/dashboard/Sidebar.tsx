import { motion } from "framer-motion";
import {
  BarChart3,
  ChevronDown,
  LayoutDashboard,
  Network,
  Search,
  Shield,
  Sparkles,
} from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import { aiSummary, connectedSystems, headerStats } from "@/lib/dashboard-data";

const nav = [
  { icon: LayoutDashboard, label: "Executive Overview", badge: null, to: "/" },
  { icon: BarChart3, label: "Risk Analytics", badge: null, to: "/analytics" },
  {
    icon: Search,
    label: "Investigations",
    badge: String(headerStats.investigationCount),
    to: "/investigations",
  },
  { icon: Network, label: "Privilege Graph", badge: null, to: "/graph" },
  {
    icon: Sparkles,
    label: "AI Copilot",
    badge: String(aiSummary.criticalUsers),
    to: "/assistant",
  },
] as const;

export function Sidebar() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <aside className="glass-strong sticky top-0 flex h-screen w-[280px] shrink-0 flex-col border-r border-border/60">
      <div className="border-b border-border/50 px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div
              className="absolute inset-0 rounded-xl blur-lg"
              style={{ background: "var(--gradient-primary)", opacity: 0.6 }}
            />
            <div
              className="relative flex h-11 w-11 items-center justify-center rounded-xl"
              style={{ background: "var(--gradient-primary)" }}
            >
              <Shield className="h-6 w-6 text-white" strokeWidth={2.4} />
            </div>
          </div>
          <div>
            <div className="font-display text-[17px] font-bold leading-tight tracking-tight">
              IdentityGuard <span className="text-gradient">AI</span>
            </div>
            <div className="mt-0.5 text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
              Hybrid Identity Risk Ops
            </div>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4">
        {nav.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.to;

          return (
            <Link
              key={item.label}
              to={item.to}
              className="group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {isActive && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute inset-0 rounded-lg"
                  style={{
                    background:
                      "linear-gradient(90deg, oklch(0.7 0.18 250 / 18%), oklch(0.62 0.22 290 / 8%))",
                    boxShadow: "inset 0 0 0 1px oklch(0.7 0.18 250 / 35%)",
                  }}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              {isActive && (
                <div
                  className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full"
                  style={{
                    background: "var(--gradient-primary)",
                    boxShadow: "var(--glow-primary)",
                  }}
                />
              )}
              <Icon
                className={`relative h-[18px] w-[18px] transition-colors ${
                  isActive ? "text-primary" : "group-hover:text-foreground"
                }`}
              />
              <span className={`relative flex-1 text-left ${isActive ? "text-foreground" : ""}`}>
                {item.label}
              </span>
              {item.badge && (
                <span className="relative rounded-md bg-primary/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}

        <div className="px-3 pb-2 pt-6 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground/70">
          Connected Systems
        </div>
        <div className="space-y-0.5">
          {connectedSystems.map((system) => (
            <div
              key={system.name}
              className="flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-white/[0.03]"
            >
              <div
                className="flex h-6 w-6 items-center justify-center rounded-md text-[10px] font-bold text-white"
                style={{ background: system.color }}
              >
                {system.initial}
              </div>
              <span className="flex-1 text-[13px] text-foreground/85">{system.name}</span>
              <div className="flex items-center gap-1.5">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[var(--low)]" />
                <span className="text-[10.5px] font-medium text-[var(--low)]">Live</span>
              </div>
            </div>
          ))}
        </div>
      </nav>

      <div className="border-t border-border/50 p-3">
        <button className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2 transition-colors hover:bg-white/[0.04]">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold text-white"
            style={{ background: "var(--gradient-primary)" }}
          >
            SA
          </div>
          <div className="flex-1 text-left">
            <div className="text-sm font-semibold">Security Analyst</div>
            <div className="text-[11px] text-muted-foreground">hybrid.id@company.com</div>
          </div>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </button>
      </div>
    </aside>
  );
}
