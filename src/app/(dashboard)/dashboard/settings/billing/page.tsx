"use client";

import { CreditCard, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pricingPlans } from "@/config/pricing";

const PLAN_IDS: Record<string, string> = {
  free: "",
  breeder: "hodowca_monthly",
  premium: "premium_monthly",
  kennel_pro: "kennel_pro_monthly",
};

export default function BillingSettingsPage() {
  async function checkout(planId: string) {
    if (!planId) return;
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: planId }),
    });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
  }

  return (
    <main className="h-full overflow-y-auto p-6 lg:p-8">
      <div>
        <p className="text-sm text-muted-foreground">Premium i płatności</p>
        <h1 className="text-3xl font-bold">Płatności</h1>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-4">
        {pricingPlans.map((plan) => (
          <article key={plan.id} className="rounded-lg border bg-card p-5 flex flex-col">
            <CreditCard className="h-5 w-5 text-primary" />
            <h2 className="mt-4 text-xl font-semibold">{plan.name}</h2>
            <p className="mt-1 min-h-10 text-sm text-muted-foreground">{plan.description}</p>
            <p className="mt-4 text-3xl font-bold">{plan.price.monthly} {plan.currency}</p>
            <p className="text-sm text-muted-foreground">miesięcznie</p>
            <div className="mt-4 flex-1 space-y-2">
              {plan.features.slice(0, 4).map((f) => (
                <p key={f} className="text-xs text-muted-foreground">✓ {f}</p>
              ))}
            </div>
            {plan.id !== "free" && (
              <Button className="mt-4 w-full" onClick={() => checkout(PLAN_IDS[plan.id as keyof typeof PLAN_IDS])}>
                Wybierz {plan.name}
              </Button>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}
