"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import type { Demo } from "@/lib/demos";
import { useLang } from "./LanguageProvider";

interface SavedBooking {
  demoName: string;
  itemLabel: string;
  total: number;
  deposit: number;
  deliveryFee: number;
  name: string;
  date?: string;
  time?: string;
  guests?: number;
  travellers?: number;
  nights?: number;
  qty?: number;
}

export default function BookingForm({ demo }: { demo: Demo }) {
  const { tr } = useLang();
  const [itemKey, setItemKey] = useState(demo.bookingItems[0]?.key ?? "");
  const [qty, setQty] = useState(1);
  const [nights, setNights] = useState(2);
  const [travellers, setTravellers] = useState(2);
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("20:00");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pro, setPro] = useState(demo.bookingPros?.[0] ?? "");
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState<SavedBooking | null>(null);
  const [error, setError] = useState("");

  const item = demo.bookingItems.find((i) => i.key === itemKey) ?? demo.bookingItems[0];

  /* Furniro "Add to cart" on a product card pre-selects that product
     here (same form, same order flow — the card just jumps to it). */
  useEffect(() => {
    const onAdd = (e: Event) => {
      const d = (e as CustomEvent<{ slug?: string; itemKey?: string }>).detail;
      if (d?.slug === demo.slug && d?.itemKey) setItemKey(d.itemKey);
    };
    window.addEventListener("atlas:add-to-order", onAdd);
    return () => window.removeEventListener("atlas:add-to-order", onAdd);
  }, [demo.slug]);

  // Client-side preview only — the server recomputes the authoritative total.
  const preview = useMemo(() => {
    if (!item) return { total: 0, deposit: 0, delivery: 0 };
    let total = 0;
    let deposit = 0;
    let delivery = 0;
    if (demo.bookingKind === "travel") {
      total = item.price * travellers;
      deposit = Math.round(total * 0.2);
    } else if (demo.bookingKind === "stay") {
      total = item.price * nights;
    } else if (demo.bookingKind === "join") {
      total = item.price + (itemKey === "day-pass" ? 0 : 100);
    } else if (demo.bookingKind === "order") {
      total = item.price * qty;
      if (demo.slug === "snack-atlas") {
        delivery = total >= 150 ? 0 : 15;
        total += delivery;
      }
    } else if (demo.bookingKind === "viewing" || demo.bookingKind === "reservation") {
      total = 0;
    } else {
      total = item.price;
    }
    return { total, deposit, delivery };
  }, [demo, item, itemKey, qty, nights, travellers]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        demo: demo.slug,
        itemKey,
        qty,
        nights,
        travellers,
        guests,
        date,
        time,
        name,
        phone,
        pro: pro || undefined,
        note: note || undefined,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Something went wrong.");
      return;
    }
    setSaved({
      demoName: data.demoName,
      itemLabel: data.itemLabel,
      total: data.total,
      deposit: data.deposit,
      deliveryFee: data.deliveryFee ?? 0,
      name,
      date: date || undefined,
      time: demo.bookingKind === "reservation" || demo.bookingKind === "appointment" ? time : undefined,
      guests: demo.bookingKind === "reservation" ? guests : undefined,
      travellers: demo.bookingKind === "travel" ? travellers : undefined,
      nights: demo.bookingKind === "stay" ? nights : undefined,
      qty: demo.bookingKind === "order" ? qty : undefined,
    });
  }

  // Confirmation is rendered from the SAVED booking + the CURRENT language
  // dictionary at render time, so switching language re-renders it.
  if (saved) {
    if (demo.bookingKind === "travel") {
      return (
        <div className="confirm">
          <h3>
            {tr("travel.ok.title")} {saved.name}.
          </h3>
          <p>
            {saved.itemLabel} · {saved.travellers} {tr("travel.ok.travellers")}
            {saved.date ? ` · ${tr("travel.ok.departs")} ${saved.date}` : ""}
          </p>
          <p>
            {tr("travel.ok.total")}: {saved.total.toLocaleString()} MAD · {tr("travel.ok.deposit")}:{" "}
            {saved.deposit.toLocaleString()} MAD
          </p>
          <p>{tr("travel.ok.note")}</p>
        </div>
      );
    }
    return (
      <div className="confirm">
        <h3>
          {tr("book.ok.title")} {saved.name}, {tr("book.ok.reservation")}
        </h3>
        <p>
          {saved.itemLabel}
          {saved.date ? ` · ${tr("book.ok.on")} ${saved.date}` : ""}
          {saved.time ? ` ${tr("book.ok.at")} ${saved.time}` : ""}
          {saved.guests ? ` · ${saved.guests} ${tr("book.ok.guests")}` : ""}
          {saved.nights ? ` · ${saved.nights} ${tr("book.ok.nights")}` : ""}
        </p>
        {saved.total > 0 ? (
          <p>
            {tr("book.ok.total")}: {saved.total.toLocaleString()} MAD
            {saved.deposit > 0 ? ` · ${tr("demo.deposit")}: ${saved.deposit.toLocaleString()} MAD` : ""}
          </p>
        ) : null}
        <p>{tr("book.ok.note")}</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="field">
        <label htmlFor={`b-item-${demo.slug}`}>{tr("demo.item")}</label>
        <select id={`b-item-${demo.slug}`} value={itemKey} onChange={(e) => setItemKey(e.target.value)}>
          {demo.bookingItems.map((i) => (
            <option key={i.key} value={i.key}>
              {i.label} — {i.price > 0 ? `${i.price.toLocaleString()} MAD` : tr("demo.free")}
              {i.unit ? ` ${i.unit}` : ""}
            </option>
          ))}
        </select>
      </div>

      {demo.bookingKind === "order" ? (
        <div className="field">
          <label htmlFor={`b-qty-${demo.slug}`}>{tr("demo.qty")}</label>
          <input
            id={`b-qty-${demo.slug}`}
            type="number"
            min={1}
            max={20}
            value={qty}
            onChange={(e) => setQty(Number(e.target.value) || 1)}
          />
        </div>
      ) : null}

      {demo.bookingKind === "stay" ? (
        <div className="field">
          <label htmlFor={`b-nights-${demo.slug}`}>{tr("demo.nights")}</label>
          <input
            id={`b-nights-${demo.slug}`}
            type="number"
            min={1}
            max={30}
            value={nights}
            onChange={(e) => setNights(Number(e.target.value) || 1)}
          />
        </div>
      ) : null}

      {demo.bookingKind === "travel" ? (
        <div className="field">
          <label htmlFor={`b-trav-${demo.slug}`}>{tr("demo.travellers")}</label>
          <input
            id={`b-trav-${demo.slug}`}
            type="number"
            min={1}
            max={20}
            value={travellers}
            onChange={(e) => setTravellers(Number(e.target.value) || 1)}
          />
        </div>
      ) : null}

      {demo.bookingKind === "reservation" ? (
        <div className="form-row">
          <div className="field">
            <label htmlFor={`b-guests-${demo.slug}`}>{tr("demo.guests")}</label>
            <input
              id={`b-guests-${demo.slug}`}
              type="number"
              min={1}
              max={20}
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value) || 1)}
            />
          </div>
          <div className="field">
            <label htmlFor={`b-time-${demo.slug}`}>{tr("demo.time")}</label>
            <input id={`b-time-${demo.slug}`} type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          </div>
        </div>
      ) : null}

      {demo.bookingPros ? (
        <div className="field">
          <label htmlFor={`b-pro-${demo.slug}`}>{tr("demo.pro")}</label>
          <select id={`b-pro-${demo.slug}`} value={pro} onChange={(e) => setPro(e.target.value)}>
            {demo.bookingPros.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      ) : null}

      <div className="form-row">
        <div className="field">
          <label htmlFor={`b-date-${demo.slug}`}>{tr("demo.date")}</label>
          <input
            id={`b-date-${demo.slug}`}
            type="date"
            required={demo.bookingKind !== "order"}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor={`b-name-${demo.slug}`}>{tr("demo.name")}</label>
          <input id={`b-name-${demo.slug}`} required value={name} onChange={(e) => setName(e.target.value)} />
        </div>
      </div>
      <div className="field">
        <label htmlFor={`b-phone-${demo.slug}`}>{tr("demo.phone")}</label>
        <input id={`b-phone-${demo.slug}`} required value={phone} onChange={(e) => setPhone(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor={`b-note-${demo.slug}`}>{tr("demo.note")}</label>
        <textarea id={`b-note-${demo.slug}`} rows={2} value={note} onChange={(e) => setNote(e.target.value)} />
      </div>

      <p className="mono">
        {tr("demo.total")}: {preview.total.toLocaleString()} MAD
        {preview.deposit > 0 ? ` · ${tr("demo.deposit")}: ${preview.deposit.toLocaleString()} MAD` : ""}
        {preview.delivery > 0 ? ` · ${tr("demo.delivery")}: ${preview.delivery.toLocaleString()} MAD` : ""}
        {demo.slug === "snack-atlas" && preview.delivery === 0 && preview.total >= 150 ? ` · ${tr("demo.freeDelivery")}` : ""}
      </p>
      <button className="btn" type="submit">{tr("demo.submit")}</button>
      {error ? <p className="error">{error}</p> : null}
    </form>
  );
}
