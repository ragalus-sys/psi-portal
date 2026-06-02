import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const PRICE_IDS: Record<string, string> = {
  hodowca_monthly: "price_hodowca_monthly",
  premium_monthly: "price_premium_monthly",
  kennel_pro_monthly: "price_kennel_pro_monthly",
};

export async function POST(request: Request) {
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeKey || stripeKey === "your_stripe_secret_key") {
    return NextResponse.json({ url: "/pricing?status=not-configured" });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  const { data: userData } = await supabase.auth.getUser();
  if (!userData?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { plan } = await request.json();
  const priceId = PRICE_IDS[plan];
  if (!priceId) {
    return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
  }

  const stripe = new (await import("stripe")).default(stripeKey);

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card", "p24", "blik"],
    line_items: [{ price: priceId, quantity: 1 }],
    customer_email: userData.user.email,
    client_reference_id: userData.user.id,
    success_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/dashboard/settings/billing?success=true`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/pricing?canceled=true`,
    metadata: { user_id: userData.user.id },
  });

  return NextResponse.json({ url: session.url });
}
