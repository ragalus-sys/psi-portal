"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PawPrint } from "lucide-react";
import { dashboardNavItems, settingsNavItems } from "@/config/navigation";
import { cn } from "@/lib/utils";

export function MobileDashboardNav() {
  const pathname = usePathname();
  const items = [...dashboardNavItems, ...settingsNavItems];

  return (
    <header className="border-b bg-background md:hidden">
      <div className="flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-heading font-bold">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <PawPrint className="h-5 w-5" />
          </span>
          PSI PORTAL
        </Link>
        <Link href="/auth/login" className="text-sm font-medium text-muted-foreground">
          Zaloguj się
        </Link>
      </div>
      <nav className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-3">
        {items.map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "inline-flex h-10 shrink-0 items-center gap-2 rounded-md border px-3 text-sm font-medium text-muted-foreground",
                active && "border-primary bg-primary text-primary-foreground"
              )}
            >
              {Icon ? <Icon className="h-4 w-4" /> : null}
              {item.title}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
