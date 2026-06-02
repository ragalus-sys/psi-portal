import Link from "next/link";
import { ArrowRight, ClipboardCheck, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { adminMetrics, moderationQueue } from "@/lib/demo-data";

export const metadata = {
  title: "Panel Admin",
};

export default function AdminPage() {
  return (
    <main className="min-h-0 flex-1 overflow-y-auto">
      <section className="border-b bg-secondary/45">
        <div className="px-6 py-10 lg:px-8">
          <p className="text-sm font-medium text-primary">Operacje platformy</p>
          <h1 className="mt-3 text-4xl font-bold">Panel administracyjny</h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Widok MVP dla moderacji, użytkowników, ogłoszeń i podstawowych metryk
            biznesowych PSI PORTAL.
          </p>
        </div>
      </section>

      <section className="grid gap-4 px-6 py-8 md:grid-cols-2 xl:grid-cols-4 lg:px-8">
        {adminMetrics.map((metric) => (
          <article key={metric.label} className="rounded-lg border bg-card p-5">
            <p className="text-sm text-muted-foreground">{metric.label}</p>
            <p className="mt-2 text-3xl font-bold">{metric.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{metric.helper}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 px-6 pb-10 lg:grid-cols-[1fr_340px] lg:px-8">
        <div className="rounded-lg border bg-card p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">Kolejka moderacji</h2>
              <p className="text-sm text-muted-foreground">
                Dokumenty, ogłoszenia i hodowle oczekujące na decyzję.
              </p>
            </div>
            <ClipboardCheck className="h-5 w-5 text-primary" />
          </div>
          <div className="mt-5 space-y-3">
            {moderationQueue.map((item) => (
              <article key={item.id} className="grid gap-4 rounded-md border p-4 md:grid-cols-[1fr_auto]">
                <div>
                  <p className="text-sm font-medium text-primary">{item.type}</p>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.reason}</p>
                </div>
                <span className="h-fit rounded-md bg-secondary px-2 py-1 text-sm">
                  {item.priority}
                </span>
              </article>
            ))}
          </div>
        </div>

        <aside className="space-y-3">
          {[
            ["Użytkownicy", "/admin/users", Users],
            ["Ogłoszenia", "/admin/listings", Shield],
            ["Analityka", "/admin/analytics", ArrowRight],
          ].map(([label, href, Icon]) => (
            <Button key={href as string} asChild variant="outline" className="w-full justify-between">
              <Link href={href as string}>
                <span className="inline-flex items-center gap-2">
                  <Icon className="h-4 w-4" />
                  {label as string}
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          ))}
        </aside>
      </section>
    </main>
  );
}