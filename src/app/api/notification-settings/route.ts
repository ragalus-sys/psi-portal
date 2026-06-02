import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });
  }

  const { data: { user: authUser } } = await supabase.auth.getUser();
  if (!authUser) {
    return NextResponse.json({ error: "Zaloguj się" }, { status: 401 });
  }

  const { data } = await supabase
    .from("user_notification_settings")
    .select("*")
    .eq("user_id", authUser.id)
    .maybeSingle();

  return NextResponse.json({
    settings: data || {
      new_messages: true,
      mating_requests: true,
      ai_matching_results: true,
      document_verification: true,
      premium_changes: true,
    },
  });
}

export async function PUT(request: Request) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });
  }

  const { data: { user: authUser } } = await supabase.auth.getUser();
  if (!authUser) {
    return NextResponse.json({ error: "Zaloguj się" }, { status: 401 });
  }

  const body = await request.json();
  const { new_messages, mating_requests, ai_matching_results, document_verification, premium_changes } = body;

  const settings = {
    new_messages: new_messages ?? true,
    mating_requests: mating_requests ?? true,
    ai_matching_results: ai_matching_results ?? true,
    document_verification: document_verification ?? true,
    premium_changes: premium_changes ?? true,
  };

  const { data: existing } = await supabase
    .from("user_notification_settings")
    .select("id")
    .eq("user_id", authUser.id)
    .maybeSingle();

  if (existing) {
    const { error } = await supabase
      .from("user_notification_settings")
      .update(settings)
      .eq("user_id", authUser.id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
  } else {
    const { error } = await supabase
      .from("user_notification_settings")
      .insert({ user_id: authUser.id, ...settings });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
  }

  return NextResponse.json({ success: true });
}
