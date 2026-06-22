import { NextResponse } from "next/server";
import { addAppointment, listAppointments, listBlocks } from "@/lib/store";
import { isTimeBlocked } from "@/lib/availability";
import type { BookingStatus, NewAppointment } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ appointments: listAppointments() });
}

export async function POST(req: Request) {
  const body = (await req.json()) as Partial<NewAppointment> & { status?: BookingStatus };
  if (!body.service || !body.date || !body.time || !body.name || !body.phone) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 }
    );
  }
  if (isTimeBlocked(body.date, body.time, listBlocks())) {
    return NextResponse.json(
      { error: "This time is unavailable" },
      { status: 409 }
    );
  }
  const status: BookingStatus =
    body.status && ["pending", "confirmed", "cancelled"].includes(body.status)
      ? body.status
      : "pending";
  const appt = addAppointment(
    {
      service: body.service,
      date: body.date,
      time: body.time,
      name: body.name,
      phone: body.phone,
      email: body.email?.trim() || undefined,
      viber: Boolean(body.viber),
      insurance: body.insurance || "none",
      notes: body.notes || "",
    },
    status
  );
  return NextResponse.json({ appointment: appt }, { status: 201 });
}
