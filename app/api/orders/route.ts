import { NextResponse } from "next/server";
import { z } from "zod";
import { computeOrder } from "@/lib/prices";
import { saveOrder } from "@/lib/store";

const OrderSchema = z.object({
  name: z.string().min(2).max(100),
  contact: z.string().min(5).max(120),
  businessType: z.string().min(2).max(80),
  plan: z.enum(["starter", "business", "premium"]),
  message: z.string().max(2000).optional().default(""),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = OrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid order data", details: parsed.error.flatten() }, { status: 400 });
    }
    // Price/deposit are computed server-side from the plan key only.
    const computed = computeOrder(parsed.data.plan);
    const saved = await saveOrder({
      type: "order",
      name: parsed.data.name,
      contact: parsed.data.contact,
      businessType: parsed.data.businessType,
      plan: computed.plan,
      planName: computed.planName,
      price: computed.price,
      deposit: computed.deposit,
      message: parsed.data.message,
    });
    return NextResponse.json({ ok: true, id: saved.id, ...computed }, { status: 201 });
  } catch (err) {
    console.error("POST /api/orders failed", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
