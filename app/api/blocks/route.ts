import { NextResponse } from "next/server";
import { addBlock, listBlocks } from "@/lib/store";
import { isClosedDay } from "@/lib/availability";
import type { NewBlock } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ blocks: listBlocks() });
}

export async function POST(req: Request) {
  const body = (await req.json()) as Partial<NewBlock>;
  if (!body.date) {
    return NextResponse.json({ error: "Missing date" }, { status: 400 });
  }
  if (isClosedDay(body.date)) {
    return NextResponse.json(
      { error: "Day is already closed" },
      { status: 400 }
    );
  }
  const allDay = Boolean(body.allDay);
  if (!allDay && (!body.start || !body.end)) {
    return NextResponse.json(
      { error: "Time range required when not blocking the full day" },
      { status: 400 }
    );
  }
  const block = addBlock({
    date: body.date,
    allDay,
    start: allDay ? undefined : body.start,
    end: allDay ? undefined : body.end,
  });
  return NextResponse.json({ block }, { status: 201 });
}
