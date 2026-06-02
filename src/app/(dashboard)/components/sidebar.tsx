"use client";

import { useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, PawPrint } from "lucide-react";
import { dashboardNavItems, settingsNavItems } from "@/config/navigation";
import { cn } from "@/lib/utils";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";
import { ThemeToggle } from "@/components/theme-toggle";
import { NotificationBadge } from "@/components/notification-badge";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = useCallback(async () => {
    const supabase = createSupabaseBrowserClient();
    if (supabase && isSupabaseConfigured()) {
      await supabase.auth.signOut();
    }
    router.push("/auth/login");
    router.refresh();
  }, [router]);

  return (
    <aside className="hidden w-64 shrink-0 border-r border-sidebar-border bg-sidebar text-sidebar-foreground md:block">
      <div className="flex h-full flex-col">
        <div className="flex items-center border-b border-sidebar-border p-5">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <PawPrint className="h-5 w-5" />
            </span>
            <div>
              <p className="text-base font-bold">PSI PORTAL</p>
              <p className="text-xs text-muted-foreground">Breeder OS</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <p className="px-3 pb-2 text-xs font-semibold uppercase text-muted-foreground">
            Praca
          </p>
          <div className="space-y-1">
            {dashboardNavItems.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                    active && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
                  )}
                >
                  <span className="flex items-center gap-3">
                    {Icon ? <Icon className="h-4 w-4" /> : null}
                    {item.title}
                  </span>
                  {item.href === "/dashboard/notifications" ? (
                    <NotificationBadge />
                  ) : item.badge ? (
                    <span className="rounded-md bg-background/80 px-1.5 py-0.5 text-xs text-foreground">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </div>

          <p className="mt-6 px-3 pb-2 text-xs font-semibold uppercase text-muted-foreground">
            Konto
          </p>
          <div className="space-y-1">
            {settingsNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {Icon ? <Icon className="h-4 w-4" /> : null}
                  {item.title}
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="border-t border-sidebar-border p-4">
          <div className="mb-3 flex justify-end">
            <ThemeToggle />
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-accent text-sm font-bold text-accent-foreground">
              JD
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">Jan Deweloper</p>
              <p className="text-xs text-muted-foreground">Breeder Pro</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="mt-4 flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <LogOut className="h-4 w-4" />
            Wyloguj
          </button>
        </div>
      </div>
    </aside>
  );
}
