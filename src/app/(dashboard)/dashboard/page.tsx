import Link from "next/link";
import { ArrowRight, Bell, Dog, MessageSquare, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { activity, dashboardStats, dogs } from "@/lib/demo-data";

export default function DashboardPage() {
  return (
    <main className="h-full overflow-y-auto p-6 lg:p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Faza 1 MVP</p>
          <h1 className="text-3xl font-bold">Dashboard hodowcy</h1>
        </div>
        <Button asChild>
          <Link href="/dashboard/dogs">
            Dodaj profil psa
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat) => (
          <div key={stat.label} className="rounded-lg border bg-card p-5">
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="mt-2 text-3xl font-bold">{stat.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{stat.helper}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <section className="rounded-lg border bg-card p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">Aktywne profile psów</h2>
              <p className="text-sm text-muted-foreground">
                Podgląd danych, które będą mapowane na tabele dogs i dog_health.
              </p>
            </div>
            <Dog className="h-5 w-5 text-primary" />
          </div>
          <div className="mt-5 space-y-3">
            {dogs.map((dog) => (
              <div
                key={dog.id}
                className="grid gap-4 rounded-md border p-4 md:grid-cols-[1fr_auto]"
              >
                <div>
                  <p className="font-semibold">{dog.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {dog.breed} / {dog.sex} / {dog.city}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-md bg-secondary px-2 py-1 text-sm">
                    {dog.status}
                  </span>
                  <span className="rounded-md bg-accent/10 px-2 py-1 text-sm font-semibold text-accent">
                    {dog.score}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-lg border bg-card p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Ostatnia aktywność</h2>
            <Bell className="h-5 w-5 text-primary" />
          </div>
          <div className="mt-5 space-y-4">
            {activity.map((item) => (
              <div key={item} className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                <p className="text-sm text-muted-foreground">{item}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Button variant="outline" className="justify-start" asChild>
              <Link href="/dashboard/messages">
                <MessageSquare className="h-4 w-4" />
                Wiadomości
              </Link>
            </Button>
            <Button variant="outline" className="justify-start" asChild>
              <Link href="/dashboard/matching">
                <Sparkles className="h-4 w-4" />
                AI Matching
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}
