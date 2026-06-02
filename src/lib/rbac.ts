import { pricingPlans } from "@/config/pricing";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type PlanId = (typeof pricingPlans)[number]["id"];

export async function getUserPlan(): Promise<PlanId> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return "free";

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return "free";

  const { data: profile } = await supabase
    .from("subscriptions")
    .select("plan")
    .eq("user_id", user.id)
    .single();

  if (profile && profile.plan && ["breeder", "premium", "kennel_pro"].includes(profile.plan)) {
    return profile.plan as PlanId;
  }

  return "free";
}

export async function checkLimit(
  resource: "dogs" | "listings" | "matchingPerMonth" | "messagesPerDay"
): Promise<{ allowed: boolean; current: number; limit: number; plan: PlanId }> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { allowed: true, current: 0, limit: -1, plan: "free" };

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { allowed: false, current: 0, limit: 0, plan: "free" };

  const plan = await getUserPlan();
  const planConfig = pricingPlans.find((p) => p.id === plan) || pricingPlans[0];
  const limit = planConfig.limits[resource] ?? 1;

  let current = 0;
  switch (resource) {
    case "dogs": {
      const { count } = await supabase
        .from("dogs")
        .select("*", { count: "exact", head: true })
        .eq("owner_id", user.id);
      current = count || 0;
      break;
    }
    case "listings": {
      const { count } = await supabase
        .from("listings")
        .select("*", { count: "exact", head: true })
        .eq("owner_id", user.id);
      current = count || 0;
      break;
    }
    case "matchingPerMonth": {
      const startOfMonth = new Date();
      startOfMonth.setDate(1);
      startOfMonth.setHours(0, 0, 0, 0);
      const { count } = await supabase
        .from("ai_matches")
        .select("*", { count: "exact", head: true })
        .or(`male_dog_id.in.(select id from dogs where owner_id = ${user.id}),female_dog_id.in.(select id from dogs where owner_id = ${user.id})`)
        .gte("created_at", startOfMonth.toISOString());
      current = count || 0;
      break;
    }
    case "messagesPerDay": {
      const startOfDay = new Date();
      startOfDay.setHours(0, 0, 0, 0);
      const { count } = await supabase
        .from("messages")
        .select("*", { count: "exact", head: true })
        .eq("sender_id", user.id)
        .gte("created_at", startOfDay.toISOString());
      current = count || 0;
      break;
    }
  }

  const allowed = limit === -1 ? true : current < limit;

  return { allowed, current, limit, plan };
}
