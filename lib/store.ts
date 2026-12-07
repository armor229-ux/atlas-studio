// Simple file store for orders and bookings.
// v1 storage: JSON files under ./data (local file store). No credentials are
// hard-coded and no external DB is required to run the site. To move to
// Supabase later, replace these two functions with Supabase inserts and set
// NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY in Vercel env vars —
// the API routes only call saveOrder / saveBooking / readAll, so the swap is
// one file. The data/ directory is git-ignored (see .gitignore).

import { promises as fs } from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");

async function readFile<T>(name: string): Promise<T[]> {
  try {
    const raw = await fs.readFile(path.join(DATA_DIR, name), "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

async function writeFile(name: string, rows: unknown[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(path.join(DATA_DIR, name), JSON.stringify(rows, null, 2), "utf-8");
}

export async function saveOrder(row: Record<string, unknown>) {
  const rows = await readFile<Record<string, unknown>>("orders.json");
  const withMeta = { id: rows.length + 1, createdAt: new Date().toISOString(), ...row };
  rows.push(withMeta);
  await writeFile("orders.json", rows);
  return withMeta;
}

export async function saveBooking(row: Record<string, unknown>) {
  const rows = await readFile<Record<string, unknown>>("bookings.json");
  const withMeta = { id: rows.length + 1, createdAt: new Date().toISOString(), ...row };
  rows.push(withMeta);
  await writeFile("bookings.json", rows);
  return withMeta;
}

export async function readAll() {
  const orders = await readFile<Record<string, unknown>>("orders.json");
  const bookings = await readFile<Record<string, unknown>>("bookings.json");
  // Newest first.
  return {
    orders: [...orders].reverse(),
    bookings: [...bookings].reverse(),
  };
}
