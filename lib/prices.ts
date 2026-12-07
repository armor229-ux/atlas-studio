// Server-side price tables and computation.
// The client NEVER sends a price — it sends only keys (plan / item / qty /
// nights / travellers). The server looks the price up here and computes the
// total and deposit. This file is used only by the API routes.

import { DEMOS, PLANS, type PlanKey } from "./demos";

export const PLAN_PRICES: Record<PlanKey, { price: number; deposit: number }> = {
  starter: { price: 1500, deposit: 750 },
  business: { price: 2900, deposit: 1450 },
  premium: { price: 4900, deposit: 2450 },
};

export function computeOrder(planKey: string) {
  const plan = PLANS.find((p) => p.key === planKey);
  if (!plan) throw new Error("Unknown plan");
  const p = PLAN_PRICES[plan.key as PlanKey];
  return { plan: plan.key, planName: plan.name, price: p.price, deposit: p.deposit };
}

export interface BookingInput {
  demo: string;
  itemKey: string;
  qty?: number;
  nights?: number;
  travellers?: number;
}

export function computeBooking(input: BookingInput) {
  const demo = DEMOS.find((d) => d.slug === input.demo);
  if (!demo) throw new Error("Unknown demo");
  const item = demo.bookingItems.find((i) => i.key === input.itemKey);
  if (!item) throw new Error("Unknown booking item");

  const qty = Math.max(1, Math.min(20, input.qty ?? 1));
  const nights = Math.max(1, Math.min(30, input.nights ?? 1));
  const travellers = Math.max(1, Math.min(20, input.travellers ?? 1));

  let total = 0;
  let deposit = 0;
  let deliveryFee = 0;

  switch (demo.bookingKind) {
    case "travel":
      total = item.price * travellers;
      deposit = Math.round(total * 0.2);
      break;
    case "stay":
      total = item.price * nights;
      break;
    case "join":
      // Monthly plan + 100 MAD joining fee, except day pass (no joining fee).
      total = item.price + (input.itemKey === "day-pass" ? 0 : 100);
      break;
    case "order": {
      total = item.price * qty;
      // Snack Atlas: delivery 15 MAD, free over 150 MAD.
      if (demo.slug === "snack-atlas") deliveryFee = total >= 150 ? 0 : 15;
      total += deliveryFee;
      break;
    }
    case "viewing":
      // A viewing request costs nothing — the price shown is the property price.
      total = 0;
      break;
    default:
      // reservation / appointment: the item price itself (0 for reservations).
      total = item.price;
      break;
  }

  return {
    demo: demo.slug,
    demoName: demo.name,
    itemKey: item.key,
    itemLabel: item.label,
    unitPrice: item.price,
    qty,
    nights,
    travellers,
    deliveryFee,
    total,
    deposit,
  };
}
