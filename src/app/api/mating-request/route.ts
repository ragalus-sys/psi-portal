import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase nie skonfigurowane" }, { status: 500 });
  }

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Zaloguj się" }, { status: 401 });
  }

  const body = await request.json();
  const { male_dog_id, female_dog_id, receiver_id, message } = body;

  if (!male_dog_id || !female_dog_id || !receiver_id) {
    return NextResponse.json({ error: "Brak wymaganych pól" }, { status: 400 });
  }

  if (receiver_id === user.id) {
    return NextResponse.json({ error: "Nie możesz wysłać zapytania do samego siebie" }, { status: 400 });
  }

  const { error } = await supabase.from("mating_requests").insert({
    sender_id: user.id,
    receiver_id,
    male_dog_id,
    female_dog_id,
    message: message || null,
    status: "pending",
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await supabase.from("notifications").insert({
    user_id: receiver_id,
    type: "mating_request",
    title: "Nowe zapytanie o krycie",
    body: `Otrzymałeś nowe zapytanie o krycie.`,
    is_read: false,
  });

  return NextResponse.json({ success: true });
}
