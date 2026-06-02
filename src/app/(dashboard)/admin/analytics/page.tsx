import { BarChart3, TrendingUp } from "lucide-react";
import { adminMetrics } from "@/lib/demo-data";

export const metadata = {
  title: "Admin Analityka",
};

export default function AdminAnalyticsPage() {
  return (
    <main className="min-h-0 flex-1 overflow-y-auto">
      <section className="px-6 py-10 lg:px-8">
        <p className="text-sm font-medium text-primary">Analityka</p>
        <h1 className="mt-3 text-4xl font-bold">Metryki platformy</h1>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {adminMetrics.map((metric) => (
            <article key={metric.label} className="rounded-lg border bg-card p-5">
              <BarChart3 className="h-5 w-5 text-primary" />
              <p className="mt-4 text-sm text-muted-foreground">{metric.label}</p>
              <p className="mt-2 text-3xl font-bold">{metric.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{metric.helper}</p>
            </article>
          ))}
        </div>
        <section className="mt-6 rounded-lg border bg-card p-5">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-5 w-5 text-accent" />
            <h2 className="text-xl font-semibold">Lejek MVP</h2>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-4">
            {["Rejestracja", "Profil psa", "Ogłoszenie", "Kontakt"].map((step, index) => (
              <div key={step} className="rounded-md bg-secondary p-4">
                <p className="text-sm text-muted-foreground">Krok {index + 1}</p>
                <p className="mt-1 font-semibold">{step}</p>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}