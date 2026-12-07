import type { Metadata } from "next";
import { readAll } from "@/lib/store";

export const metadata: Metadata = {
  title: "Studio inbox | Atlas Studio",
  description: "Orders and bookings for the Atlas Studio owner.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function InboxPage() {
  const { orders, bookings } = await readAll();

  return (
    <section>
      <div className="wrap">
        <p className="label">Atlas Studio — owner only</p>
        <h1>Studio inbox</h1>
        <p>
          Orders and bookings, newest first. This page is for the studio owner only — it is not linked from the
          public site and it is not indexed. v1 note: it is protected by obscurity only; add password auth before
          sharing the link with anyone.
        </p>

        <h2 style={{ marginTop: 48 }}>Orders</h2>
        {orders.length === 0 ? (
          <p>No orders yet.</p>
        ) : (
          <table className="inbox-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Name</th>
                <th>Contact</th>
                <th>Business</th>
                <th>Plan</th>
                <th>Price</th>
                <th>Deposit</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o: Record<string, unknown>, i: number) => (
                <tr key={String(o.id ?? i)}>
                  <td>{String(o.createdAt ?? "").slice(0, 10)}</td>
                  <td>{String(o.name ?? "")}</td>
                  <td>{String(o.contact ?? "")}</td>
                  <td>{String(o.businessType ?? "")}</td>
                  <td>{String(o.planName ?? "")}</td>
                  <td>{Number(o.price ?? 0).toLocaleString()} MAD</td>
                  <td>{Number(o.deposit ?? 0).toLocaleString()} MAD</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <h2 style={{ marginTop: 48 }}>Bookings</h2>
        {bookings.length === 0 ? (
          <p>No bookings yet.</p>
        ) : (
          <table className="inbox-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Name</th>
                <th>Demo</th>
                <th>Item</th>
                <th>Details</th>
                <th>Total</th>
                <th>Deposit</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b: Record<string, unknown>, i: number) => (
                <tr key={String(b.id ?? i)}>
                  <td>{String(b.createdAt ?? "").slice(0, 10)}</td>
                  <td>{String(b.name ?? "")}</td>
                  <td>{String(b.demoName ?? "")}</td>
                  <td>{String(b.itemLabel ?? "")}</td>
                  <td>
                    {b.date ? `on ${String(b.date)} ` : ""}
                    {b.time ? `at ${String(b.time)} ` : ""}
                    {b.travellers ? `${String(b.travellers)} travellers ` : ""}
                    {b.nights ? `${String(b.nights)} nights ` : ""}
                    {b.guests ? `${String(b.guests)} guests ` : ""}
                    {b.pro ? `· ${String(b.pro)}` : ""}
                  </td>
                  <td>{Number(b.total ?? 0).toLocaleString()} MAD</td>
                  <td>{Number(b.deposit ?? 0).toLocaleString()} MAD</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
