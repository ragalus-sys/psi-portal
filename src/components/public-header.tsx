"use client";

import { useState } from "react";
import Link from "next/link";
import { Dog, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mainNavItems } from "@/config/navigation";
import { ThemeToggle } from "@/components/theme-toggle";

export function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-heading text-lg font-bold">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Dog className="h-5 w-5" />
          </span>
          PSI PORTAL
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {mainNavItems.map((item) => (
            <Button key={item.href} asChild variant="ghost" size="sm">
              <Link href={item.href}>{item.title}</Link>
            </Button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild variant="ghost" className="hidden sm:inline-flex">
            <Link href="/auth/login">Logowanie</Link>
          </Button>
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/auth/register">Załóż konto</Link>
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t bg-background md:hidden">
          <div className="flex flex-col gap-1 px-4 py-3">
            {mainNavItems.map((item) => (
              <Button
                key={item.href}
                asChild
                variant="ghost"
                size="sm"
                className="justify-start"
                onClick={() => setMobileOpen(false)}
              >
                <Link href={item.href}>{item.title}</Link>
              </Button>
            ))}
            <div className="mt-2 flex flex-col gap-1 border-t pt-2">
              <Button
                asChild
                variant="ghost"
                size="sm"
                className="justify-start sm:hidden"
              >
                <Link href="/auth/login">Logowanie</Link>
              </Button>
              <Button
                asChild
                size="sm"
                className="justify-start sm:hidden"
              >
                <Link href="/auth/register">Załóż konto</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
