import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { createHash } from "node:crypto";

/** Persistent order storage — local SQLite file (Node built-in, no deps).
 * Path overridable with ATLAS_DB_PATH; default <cwd>/data/orders.db.
 * On serverless/ephemeral hosts point ATLAS_DB_PATH at a persistent volume
 * or replace this module with a hosted DB — see DATABASE.md. */
const DB_PATH = process.env.ATLAS_DB_PATH || join(process.cwd(), "data", "orders.db");
let db: DatabaseSync | null = null;
function getDb(): DatabaseSync {
  if (db) return db;
  mkdirSync(dirname(DB_PATH), { recursive: true });
  db = new DatabaseSync(DB_PATH);
  db.exec(`CREATE TABLE IF NOT EXISTS orders(
    id TEXT PRIMARY KEY, created_at TEXT NOT NULL, name TEXT NOT NULL,
    contact TEXT NOT NULL, business_type TEXT NOT NULL, message TEXT NOT NULL DEFAULT '',
    plan TEXT NOT NULL, price INTEGER NOT NULL, deposit INTEGER NOT NULL,
    locale TEXT NOT NULL DEFAULT 'en', ip_hash TEXT NOT NULL DEFAULT '',
    notified INTEGER NOT NULL DEFAULT 0);
    CREATE INDEX IF NOT EXISTS idx_orders_contact_time ON orders(contact, created_at);
    CREATE INDEX IF NOT EXISTS idx_orders_ip_time ON orders(ip_hash, created_at);`);
  return db;
}
export const hashIp = (ip: string) =>
  ip ? createHash("sha256").update(ip).digest("hex").slice(0, 32) : "";
export type OrderRow = { id:string; name:string; contact:string; businessType:string;
  message:string; plan:string; price:number; deposit:number; locale:string; ipHash:string };
export function recentCount(column: "contact"|"ip_hash", value: string, minutes: number): number {
  if (!value) return 0;
  const since = new Date(Date.now() - minutes*60000).toISOString();
  const row = getDb().prepare(`SELECT COUNT(*) AS c FROM orders WHERE ${column}=? AND created_at>?`)
    .get(value, since) as { c: number };
  return row.c;
}
export function duplicateExists(contact: string, plan: string, message: string, minutes: number): boolean {
  const since = new Date(Date.now() - minutes*60000).toISOString();
  const row = getDb().prepare(
    "SELECT id FROM orders WHERE contact=? AND plan=? AND message=? AND created_at>? LIMIT 1")
    .get(contact, plan, message, since);
  return Boolean(row);
}
export function insertOrder(o: OrderRow): void {
  getDb().prepare(`INSERT INTO orders(id,created_at,name,contact,business_type,message,plan,price,deposit,locale,ip_hash)
    VALUES(?,?,?,?,?,?,?,?,?,?,?)`)
    .run(o.id, new Date().toISOString(), o.name, o.contact, o.businessType, o.message,
      o.plan, o.price, o.deposit, o.locale, o.ipHash);
}
export function markNotified(id: string): void {
  getDb().prepare("UPDATE orders SET notified=1 WHERE id=?").run(id);
}
