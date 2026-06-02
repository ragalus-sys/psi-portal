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

  const { data: user } = await supabase
    .from("users")
    .select("id, email, name, avatar, role")
    .eq("id", authUser.id)
    .single();

  if (!user) {
    return NextResponse.json({ error: "Profil nie znaleziony" }, { status: 404 });
  }

  const { data: breederProfile } = await supabase
    .from("breeder_profiles")
    .select("description, country, city, verified")
    .eq("user_id", authUser.id)
    .maybeSingle();

  return NextResponse.json({
    id: (user as any).id,
    email: (user as any).email,
    name: (user as any).name,
    avatar: (user as any).avatar,
    role: (user as any).role,
    city: (breederProfile as any)?.city || "",
    country: (breederProfile as any)?.country || "Polska",
    description: (breederProfile as any)?.description || "",
    verified: (breederProfile as any)?.verified || false,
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
  const { name, city, description } = body;

  const updates: Record<string, string> = {};
  if (name) updates.name = name;

  if (Object.keys(updates).length > 0) {
    const { error: userError } = await supabase
      .from("users")
      .update(updates)
      .eq("id", authUser.id);

    if (userError) {
      return NextResponse.json({ error: userError.message }, { status: 500 });
    }
  }

  if (city || description !== undefined) {
    const { data: existing } = await supabase
      .from("breeder_profiles")
      .select("id")
      .eq("user_id", authUser.id)
      .maybeSingle();

    if (existing) {
      const bpUpdates: Record<string, string> = {};
      if (city) bpUpdates.city = city;
      if (description !== undefined) bpUpdates.description = description;

      const { error: bpError } = await supabase
        .from("breeder_profiles")
        .update(bpUpdates)
        .eq("user_id", authUser.id);

      if (bpError) {
        return NextResponse.json({ error: bpError.message }, { status: 500 });
      }
    }
  }

  return NextResponse.json({ success: true });
}
