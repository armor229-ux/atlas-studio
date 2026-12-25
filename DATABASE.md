# Orders database & notifications

- Storage: SQLite file via Node built-in `node:sqlite` (Node >= 22.5; tested Node 24).
  Default path `data/orders.db`; override with `ATLAS_DB_PATH` (use a persistent
  volume in production — serverless ephemeral filesystems will not persist).
- Table `orders`: id, created_at, name, contact, business_type, message, plan,
  price, deposit, locale, ip_hash (SHA-256 truncated, raw IP never stored), notified.
- Anti-spam: honeypot field, per-IP rate limit (5/hour), per-contact limit (5/hour),
  exact duplicate (contact+plan+message) rejected within 10 minutes.
- Email notifications: implemented via Resend HTTP API, active ONLY when both
  `RESEND_API_KEY` and `NOTIFY_EMAIL` env vars are set (optional `NOTIFY_FROM`,
  default `Atlas Studio <onboarding@resend.dev>`). No credentials are present in
  this project, so notifications are currently OFF; submissions still persist and
  `notified` stays 0. Secrets are read server-side only, never sent to the client.
- Missing for production: persistent volume or hosted DB, RESEND_API_KEY,
  NOTIFY_EMAIL (verified sender domain in Resend for a custom From).
