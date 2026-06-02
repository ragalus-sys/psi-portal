import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripeKey || stripeKey === "your_stripe_secret_key") {
    return NextResponse.json({ received: true });
  }

  const stripe = new (await import("stripe")).default(stripeKey);
  const body = await request.text();
  const signature = request.headers.get("stripe-signature") || "";

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret || "");
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as any;
    const userId = session.metadata?.user_id;
    if (userId) {
      const supabase = await (await import("@/lib/supabase/server")).createSupabaseServerClient();
      if (supabase) {
        const plan = session.mode === "subscription" ? "premium" : "hodowca";
        await supabase.from("users").update({ role: plan }).eq("id", userId);
      }
    }
  }

  return NextResponse.json({ received: true });
}
