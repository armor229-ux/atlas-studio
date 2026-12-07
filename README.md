# Atlas Studio — Full-Stack (Next.js)

Real Next.js full-stack rebuild of Atlas Studio, Foundry-style editorial white:
pure white, Playfair Display headings, Source Sans 3 body, IBM Plex Mono
labels, ink #111111 + one coral accent #ff5a3c, hairline rules, compact
blurred navbar (18px blur, translucent white), Atlas A monogram.

## What it is

- **Home** (`app/page.tsx`): hero, 11-demo catalogue, services, Prices
  (Starter 1,500 / Business 2,900 most popular / Premium 4,900 MAD,
  50% to start, 50% on delivery), How it works, Order form, Contact
  placeholders ("Number coming soon" / "Email coming soon" — no phone or
  email invented).
- **Real routes** (`app/demos/[slug]/page.tsx`): one real page per demo,
  each with its own title and meta description — shareable and indexable.
- **Order API** (`app/api/orders/route.ts`): validates with zod, computes
  price/deposit server-side from the plan key only, saves the order.
- **Bookings API** (`app/api/bookings/route.ts`): validates with zod,
  recomputes totals/deposits server-side from server price tables
  (travel = 20% deposit; riad = nights × rate; gym = plan + 100 MAD joining
  fee; snack delivery 15 MAD, free over 150 MAD), saves the booking.
- **Studio inbox** (`app/inbox/page.tsx`): orders + bookings, newest first.
  Not linked from the public site, `robots: noindex`. v1 is owner-only by
  obscurity — add password auth before sharing the link.
- **Languages**: EN / FR / AR with Arabic RTL (client language switcher,
  persisted in localStorage). Booking confirmations are rendered from the
  saved booking + the *current* language dictionary at render time, so
  switching language after submitting re-renders the confirmation
  (Travel included: trip name, travellers, date, total, 20% deposit).

## Storage (v1)

Orders/bookings are saved to JSON files in `./data/` (`orders.json`,
`bookings.json`). No credentials are hard-coded and no external database is
required to run it. The `data/` directory is git-ignored.

To move to Supabase later: replace `lib/store.ts` with Supabase inserts and
set in Vercel → Settings → Environment Variables:
`NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`. No other file
needs to change — the API routes only call `saveOrder` / `saveBooking` /
`readAll`.

## Run locally

```bash
npm install
npm run build
npm run start   # http://localhost:3000
```

## Deploy (not done yet — needs the owner)

1. Push this folder to GitHub repo `armor229-ux/atlas-studio`
   (keep the old static `index.html` in git history; do not delete the repo).
2. Vercel project `atlas-studio` already exists and auto-deploys from
   GitHub — it auto-detects Next.js. Live URL stays
   https://atlas-studio-topaz.vercel.app/
3. No env vars are needed for v1 (local JSON store). For Supabase, add the
   two vars above in Vercel and redeploy.
4. Test live: submit one order + one Travel booking, check `/inbox`.

## Notes / honest limits

- Photos are Unsplash direct URLs (images.unsplash.com). They load at
  runtime; if Unsplash is unreachable the images fail gracefully.
- Google Fonts (Playfair Display, Source Sans 3, IBM Plex Mono, Amiri,
  Noto Sans Arabic) are loaded via `next/font/google` at build time and
  need network access during `next build`.
- No mention of AI anywhere client-visible. No phone/email invented.
