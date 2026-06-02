import Link from "next/link";
import { ArrowRight, BrainCircuit, CheckCircle2, ShieldAlert, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PublicHeader } from "@/components/public-header";
import { matches } from "@/lib/demo-data";

export const metadata = {
  title: "AI Matching",
};

export default function MatchingPage() {
  return (
    <main className="min-h-screen bg-background">
      <PublicHeader />
      <section className="border-b bg-secondary/45">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-[1fr_0.9fr] lg:px-8">
          <div>
            <p className="text-sm font-medium text-primary">Moduł AI</p>
            <h1 className="mt-3 text-4xl font-bold">Dopasowania hodowlane z oceną ryzyka</h1>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              Warstwa MVP pokazuje ranking par, uzasadnienie dopasowania i
              miejsce na analizę rodowodu, zdrowia oraz lokalizacji.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild>
                <Link href="/auth/register">
                  Uruchom matching
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/dashboard/matching">Zobacz demo</Link>
              </Button>
            </div>
          </div>
          <div className="rounded-lg border bg-card p-5">
            <BrainCircuit className="h-6 w-6 text-primary" />
            <div className="mt-5 grid gap-3">
              {["Rasa i plec", "Badania zdrowotne", "Dystans genetyczny", "Lokalizacja"].map(
                (item) => (
                  <div key={item} className="flex items-center gap-3 rounded-md border p-3">
                    <CheckCircle2 className="h-4 w-4 text-accent" />
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-6 py-10 lg:grid-cols-3 lg:px-8">
        {matches.map((match) => (
          <article key={match.id} className="rounded-lg border bg-card p-5">
            <div className="flex items-start justify-between gap-4">
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="rounded-md bg-accent/10 px-3 py-1 text-sm font-bold text-accent">
                {match.score}%
              </span>
            </div>
            <h2 className="mt-4 text-xl font-semibold">
              {match.male} + {match.female}
            </h2>
            <div className="mt-3 inline-flex items-center gap-2 rounded-md bg-secondary px-2 py-1 text-sm">
              <ShieldAlert className="h-4 w-4" />
              Ryzyko: {match.risk}
            </div>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">{match.reason}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
