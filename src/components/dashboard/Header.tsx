import { useState } from "react";
import {
  Bell,
  Calendar,
  Download,
  Filter,
  RefreshCw,
  Search,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "@tanstack/react-router";
import { alerts, compliance, headerStats, investigations } from "@/lib/dashboard-data";

export function Header() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleExport = () => {
    const payload = {
      summary: headerStats,
      investigations,
      alerts,
      compliance,
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "identityguard-prototype-export.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleSearch = () => {
    navigate({ to: "/investigations", search: query ? ({ q: query } as never) : ({} as never) });
  };

  return (
    <header className="glass-strong sticky top-0 z-30 border-b border-border/50">
      <div className="flex items-center gap-3 px-6 py-3.5">
        <div className="relative max-w-xl flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") handleSearch();
            }}
            placeholder="Search users, roles, systems, alerts... Enter to investigate"
            className="h-10 w-full rounded-lg border border-border/60 bg-white/[0.04] pl-10 pr-3 text-sm placeholder:text-muted-foreground/70 transition focus:border-primary/60 focus:bg-white/[0.06] focus:outline-none"
          />
        </div>

        <button className="flex h-10 items-center gap-2 rounded-lg border border-border/60 bg-white/[0.04] px-3.5 text-sm text-foreground/90 transition hover:bg-white/[0.08]">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span className="font-medium">{headerStats.dateRange}</span>
        </button>

        <button
          onClick={() => navigate({ to: "/analytics" })}
          className="flex h-10 items-center gap-2 rounded-lg border border-border/60 bg-white/[0.04] px-3.5 text-sm transition hover:bg-white/[0.08]"
        >
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span className="font-medium">Filters</span>
          <span className="ml-1 rounded bg-primary/20 px-1.5 py-0.5 text-[10px] text-primary">
            {headerStats.filters}
          </span>
        </button>

        <div className="h-7 w-px bg-border/60" />

        <button
          onClick={handleExport}
          className="flex h-10 items-center gap-2 rounded-lg border border-border/60 bg-white/[0.04] px-3.5 text-sm transition hover:bg-white/[0.08]"
        >
          <Download className="h-4 w-4" /> Export
        </button>

        <motion.button
          onClick={() => navigate({ to: "/assistant" })}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="glow-primary flex h-10 items-center gap-2 rounded-lg px-3.5 text-sm font-semibold text-white"
          style={{ background: "var(--gradient-primary)" }}
        >
          <Sparkles className="h-4 w-4" /> AI Summary
        </motion.button>

        <button
          onClick={() => window.location.reload()}
          className="grid h-10 w-10 place-items-center rounded-lg border border-border/60 bg-white/[0.04] transition hover:bg-white/[0.08]"
        >
          <RefreshCw className="h-4 w-4" />
        </button>

        <button
          onClick={() => navigate({ to: "/investigations" })}
          className="relative grid h-10 w-10 place-items-center rounded-lg border border-border/60 bg-white/[0.04] transition hover:bg-white/[0.08]"
        >
          <Bell className="h-4 w-4" />
          {headerStats.alertCount > 0 && (
            <span className="pulse-dot absolute right-2 top-2 h-2 w-2 rounded-full bg-[var(--critical)]" />
          )}
        </button>
      </div>
    </header>
  );
}
