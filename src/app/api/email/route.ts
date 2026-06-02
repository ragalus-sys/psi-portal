import { NextResponse } from "next/server";
import { sendEmail } from "@/lib/email";

export async function POST(request: Request) {
  const body = await request.json();
  const { to, subject, html, type } = body;

  if (!to || !subject || !html) {
    return NextResponse.json({ error: "Brak wymaganych pól: to, subject, html" }, { status: 400 });
  }

  const result = await sendEmail({ to, subject, html });

  if (!result.success) {
    return NextResponse.json({ error: result.error || "Błąd wysyłki" }, { status: 500 });
  }

  return NextResponse.json(result);
}

export const dynamic = "force-dynamic";
