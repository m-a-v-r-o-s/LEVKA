# Levká Dental Studio — sample website

A single-practice dental site (Greek-first, EN toggle) with an online booking flow
and a lightweight admin dashboard to manage appointments. Built with Next.js (App
Router), TypeScript and Tailwind CSS.

## Run it

```bash
npm install
npm run dev
```

Then open:

- Public site: http://localhost:3000
- Admin dashboard: http://localhost:3000/admin  (demo password: `levka2025`)

## How the booking demo works

Bookings made on the public site are stored **in memory on the dev server** and show
up live in `/admin`. Everything **resets when you restart the server** — this is the
"polished mock" mode. To go live, replace `lib/store.ts` with a real database
(e.g. Prisma + Postgres / Turso / Supabase) and add proper admin auth.

## Where to edit things

- `lib/config.ts` — phone, Viber number, Messenger handle, address (edit before launch)
- `lib/dict.ts` — all Greek/English copy, services, accepted insurances, time slots
- `tailwind.config.ts` — brand colors
- `components/DentalSite.tsx` — the public page sections
- `components/BookingForm.tsx` — the booking form
- `app/admin/page.tsx` — the management dashboard
- Images use `picsum.photos` placeholders — search for `img(` and `picsum` and swap in
  the practice's real photos (and add a real before/after gallery with patient consent).

## Greek-market specifics already wired in

- ΕΟΠΥΥ + private insurers (Εθνική, Interamerican, NN, Generali, Allianz, MetLife) in the
  insurance section and the booking form.
- Floating Viber + Messenger + Call buttons (`components/FloatingContacts.tsx`).
- Greek-first content with an EN toggle in the top-right.

## Change the admin password

Copy `.env.local.example` to `.env.local` and set `NEXT_PUBLIC_ADMIN_PASSWORD`.
(For a real deployment use server-side auth instead of a public env password.)
