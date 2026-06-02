import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const targetId = searchParams.get("target_id");
  const targetType = searchParams.get("target_type") || "kennel";

  if (!targetId) {
    return NextResponse.json({ error: "target_id required" }, { status: 400 });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });
  }

  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .eq("target_id", targetId)
    .eq("target_type", targetType)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const reviewerIds = [...new Set((data || []).map((r: any) => r.reviewer_id))];
  const { data: users } = await supabase
    .from("users")
    .select("id, name, avatar")
    .in("id", reviewerIds);

  const userMap = new Map((users || []).map((u: any) => [u.id, u]));

  const reviews = (data || []).map((r: any) => ({
    ...r,
    reviewer_name: userMap.get(r.reviewer_id)?.name || "Użytkownik",
    reviewer_avatar: userMap.get(r.reviewer_id)?.avatar || null,
  }));

  const avg = reviews.length
    ? reviews.reduce((sum: number, r: any) => sum + r.rating, 0) / reviews.length
    : 0;

  return NextResponse.json({ reviews, average: Math.round(avg * 10) / 10, count: reviews.length });
}

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });
  }

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Zaloguj się" }, { status: 401 });
  }

  const body = await request.json();
  const { target_id, target_type, rating, comment } = body;

  if (!target_id || !target_type || !rating) {
    return NextResponse.json({ error: "Brak wymaganych pól" }, { status: 400 });
  }

  if (rating < 1 || rating > 5) {
    return NextResponse.json({ error: "Ocena 1-5" }, { status: 400 });
  }

  const { data: existing } = await supabase
    .from("reviews")
    .select("id")
    .eq("reviewer_id", user.id)
    .eq("target_id", target_id)
    .eq("target_type", target_type);

  if (existing && existing.length > 0) {
    return NextResponse.json({ error: "Już oceniłeś tę hodowlę" }, { status: 409 });
  }

  const { data, error } = await supabase
    .from("reviews")
    .insert({ reviewer_id: user.id, target_id, target_type, rating, comment: comment || null })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ review: data });
}
