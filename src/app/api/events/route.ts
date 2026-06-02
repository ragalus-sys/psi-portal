import { NextResponse } from "next/server";
import { getAllEvents } from "@/data/events";

export const dynamic = "force-dynamic";

export async function GET() {
  const events = getAllEvents();
  return NextResponse.json(events);
}
