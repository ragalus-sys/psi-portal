import Link from "next/link";
import { Check, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PublicHeader } from "@/components/public-header";
import { pricingPlans } from "@/config/pricing";

export const metadata = {
  title: "Cennik",
};

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-background">
      <PublicHeader />
      <section className="border-b bg-secondary/45">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <p className="text-sm font-medium text-primary">Freemium dla hodowców</p>
          <h1 className="mt-3 text-4xl font-bold">Cennik PSI PORTAL</h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Plany od darmowego profilu po narzędzia dla profesjonalnych hodowli,
            z limitem profili, ogłoszeń i dostępem do AI Matching.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-6 py-10 md:grid-cols-2 xl:grid-cols-4 lg:px-8">
        {pricingPlans.map((plan) => (
          <article
            key={plan.id}
            className={`relative rounded-lg border bg-card p-5 ${
              plan.highlighted ? "border-primary shadow-lg" : ""
            }`}
          >
            {"badge" in plan ? (
              <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-md bg-primary px-2 py-1 text-xs font-semibold text-primary-foreground">
                <Crown className="h-3 w-3" />
                {plan.badge}
              </span>
            ) : null}
            <h2 className="text-xl font-semibold">{plan.name}</h2>
            <p className="mt-2 min-h-12 text-sm text-muted-foreground">{plan.description}</p>
            <div className="mt-5">
              <span className="text-4xl font-bold">{plan.price.monthly}</span>
              <span className="text-sm text-muted-foreground"> {plan.currency}/mies.</span>
            </div>
            <Button asChild className="mt-5 w-full" variant={plan.highlighted ? "default" : "outline"}>
              <Link href="/auth/register">{plan.cta}</Link>
            </Button>
            <ul className="mt-5 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-2 text-sm text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </main>
  );
}
