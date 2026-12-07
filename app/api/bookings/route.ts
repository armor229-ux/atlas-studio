import { NextResponse } from "next/server";
import { z } from "zod";
import { computeBooking } from "@/lib/prices";
import { saveBooking } from "@/lib/store";

const BookingSchema = z.object({
  demo: z.string().min(2).max(60),
  itemKey: z.string().min(1).max(60),
  qty: z.number().int().min(1).max(20).optional(),
  nights: z.number().int().min(1).max(30).optional(),
  travellers: z.number().int().min(1).max(20).optional(),
  guests: z.number().int().min(1).max(20).optional(),
  date: z.string().max(20).optional(),
  time: z.string().max(10).optional(),
  name: z.string().min(2).max(100),
  phone: z.string().min(5).max(40),
  pro: z.string().max(100).optional(),
  note: z.string().max(1000).optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = BookingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid booking data", details: parsed.error.flatten() }, { status: 400 });
    }
    // Totals/deposit are recomputed server-side from the server price tables.
    const computed = computeBooking({
      demo: parsed.data.demo,
      itemKey: parsed.data.itemKey,
      qty: parsed.data.qty,
      nights: parsed.data.nights,
      travellers: parsed.data.travellers,
    });
    const saved = await saveBooking({
      type: "booking",
      ...computed,
      date: parsed.data.date,
      time: parsed.data.time,
      guests: parsed.data.guests,
      name: parsed.data.name,
      phone: parsed.data.phone,
      pro: parsed.data.pro,
      note: parsed.data.note,
    });
    return NextResponse.json({ ok: true, id: saved.id, ...computed }, { status: 201 });
  } catch (err) {
    console.error("POST /api/bookings failed", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
