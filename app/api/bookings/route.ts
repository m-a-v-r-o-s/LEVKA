import { NextResponse } from "next/server";
import { addAppointment, listAppointments } from "@/lib/store";
import type { NewAppointment } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ appointments: listAppointments() });
}

export async function POST(req: Request) {
  const body = (await req.json()) as Partial<NewAppointment>;
  if (!body.service || !body.date || !body.time || !body.name || !body.phone) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 }
    );
  }
  const appt = addAppointment({
    service: body.service,
    date: body.date,
    time: body.time,
    name: body.name,
    phone: body.phone,
    viber: Boolean(body.viber),
    insurance: body.insurance || "none",
    notes: body.notes || "",
  });
  return NextResponse.json({ appointment: appt }, { status: 201 });
}
