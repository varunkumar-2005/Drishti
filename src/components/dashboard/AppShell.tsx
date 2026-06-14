import { Outlet } from "@tanstack/react-router";
import { Header } from "./Header";
import { RightPanel } from "./RightPanel";
import { Sidebar } from "./Sidebar";

export function AppShell() {
  return (
    <div className="flex min-h-screen w-full text-foreground">
      <Sidebar />

      <div className="flex min-w-0 flex-1">
        <main className="flex min-w-0 flex-1 flex-col">
          <Header />
          <div className="flex-1 space-y-6 p-6">
            <Outlet />
            <footer className="pb-4 pt-2 text-center text-[11px] text-muted-foreground">
              IdentityGuard AI | Hybrid identity operations workspace | Route-based working
              prototype
            </footer>
          </div>
        </main>

        <RightPanel />
      </div>
    </div>
  );
}
