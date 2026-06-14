import { Search, Filter, Download, Sparkles, RefreshCw, Bell, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export function Header() {
  return (
    <header className="sticky top-0 z-30 glass-strong border-b border-border/50">
      <div className="flex items-center gap-3 px-6 py-3.5">
        <div className="flex-1 max-w-xl relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            placeholder="Search users, roles, systems, alerts…  ⌘ K"
            className="w-full h-10 pl-10 pr-3 rounded-lg bg-white/[0.04] border border-border/60 text-sm placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary/60 focus:bg-white/[0.06] transition"
          />
        </div>

        <button className="h-10 px-3.5 rounded-lg bg-white/[0.04] border border-border/60 text-sm text-foreground/90 hover:bg-white/[0.08] transition flex items-center gap-2">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <span className="font-medium">Apr 20 – May 20, 2025</span>
        </button>

        <button className="h-10 px-3.5 rounded-lg bg-white/[0.04] border border-border/60 text-sm hover:bg-white/[0.08] transition flex items-center gap-2">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <span className="font-medium">Filters</span>
          <span className="ml-1 text-[10px] bg-primary/20 text-primary px-1.5 py-0.5 rounded">3</span>
        </button>

        <div className="h-7 w-px bg-border/60" />

        <button className="h-10 px-3.5 rounded-lg bg-white/[0.04] border border-border/60 text-sm hover:bg-white/[0.08] transition flex items-center gap-2">
          <Download className="w-4 h-4" /> Export
        </button>

        <motion.button
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
          className="h-10 px-3.5 rounded-lg text-sm font-semibold text-white flex items-center gap-2 glow-primary"
          style={{ background: "var(--gradient-primary)" }}
        >
          <Sparkles className="w-4 h-4" /> AI Summary
        </motion.button>

        <button className="w-10 h-10 rounded-lg bg-white/[0.04] border border-border/60 hover:bg-white/[0.08] transition grid place-items-center">
          <RefreshCw className="w-4 h-4" />
        </button>

        <button className="relative w-10 h-10 rounded-lg bg-white/[0.04] border border-border/60 hover:bg-white/[0.08] transition grid place-items-center">
          <Bell className="w-4 h-4" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[var(--critical)] pulse-dot" />
        </button>
      </div>
    </header>
  );
}
