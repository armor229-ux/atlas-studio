# Atlas Studio

Complete Atlas Studio website source: Next.js App Router, English (`/`),
French (`/fr`) and Arabic RTL (`/ar`), Services, Calculator, Contact Form,
and the `/api/orders` backend with SQLite persistence.

## Requirements

- Node.js 22.5 or newer (tested with Node 24; SQLite uses built-in `node:sqlite`)
- npm

## Install and develop

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Production build and start

```bash
npm ci
npm run build
npm start
```

## Database

Submissions are stored in SQLite. The schema is initialized automatically by
`lib/orders-db.ts` on first use; no migration command is required. The default
database path is `data/orders.db`. Set `ATLAS_DB_PATH` to a file on a
persistent volume in production. See `DATABASE.md` for schema, validation,
anti-spam and duplicate protection details. Database files and real submissions
must never be committed.

## Environment

Copy `.env.example` to `.env.local` for local configuration, or set the same
variables in the hosting provider. Never commit real secrets.

- `ATLAS_DB_PATH` — optional SQLite file path on persistent storage.
- `RESEND_API_KEY` and `NOTIFY_EMAIL` — enable email notifications when both
  are configured. Notifications are intentionally deferred until these are
  supplied.
- `NOTIFY_FROM` — optional verified sender.

Atlas Studio phone number and contact email are intentionally added later and
are not invented in this repository.

## Deployment

Deploy as a Node.js Next.js application (`npm run build`, then `npm start`)
on a host with a persistent filesystem/volume for `ATLAS_DB_PATH`, or replace
the SQLite module with a hosted database for ephemeral/serverless hosting.
Configure environment variables in the host, never in frontend code.

## Binary assets in this repository

Fonts, videos, images, the 3D model and Draco WASM are stored base64-encoded under `assets-encoded/` (the upload route cannot transfer raw binary). `npm ci`/`npm install` runs `scripts/decode-assets.mjs` automatically, restoring each file to its original path and verifying its SHA-256 against `assets-encoded/MANIFEST.sha256` before the build.
