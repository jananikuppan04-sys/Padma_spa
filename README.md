# Padma Spa — Bridal Studio & Booking Platform 
# LINK HERE 'padma-spa.vercel.app'

A complete, responsive website and owner-admin workflow for **Padma Spa Bridal Studio, Kanchipuram**.

The project preserves the original Google Sites information and visual direction while adding:

- Customer-facing Home, Services, Bridal, Gallery, Rewards and About pages
- Five-step online appointment booking
- One dedicated artist (Padma) across every service
- Automatic removal of every overlapping occupied time, including long bridal services
- Owner login and appointment dashboard
- Booking status workflow: pending → confirmed → checked in → in service → completed
- Date blocking and reopening for holidays, leave and special events
- Supabase PostgreSQL schema with authentication and Row-Level Security
- Database-level protection against overlapping appointments
- Vercel-ready Next.js application
- Local demo mode that works before Supabase is connected

## Official first-version assets

The uploaded Padma Spa logo and bridal photograph are stored in:

```text
public/images/padma-logo.png
public/images/padma-bride.png
```

They are intentionally used throughout the site. Replace them later with higher-resolution originals using the same filenames.

## Verified reference information

The published Google Site was used as the content reference:

- Brand: Padma Spa (Bridal Studio)
- Original message: “Look & feel beautiful. The best service. The best styles.”
- Service groups: Makeup, Hair Styling, Aari Work and Parlour Services A to Z
- Address: 47, Puthupalayam, Playerpalayam, Kanchipuram, Tamil Nadu 631501
- Phone: +91 95431 02039
- Hours:
  - Monday–Wednesday: 9:00 AM–6:00 PM
  - Thursday–Friday: 9:00 AM–8:00 PM
  - Saturday–Sunday: 9:00 AM–6:00 PM

Check these details with the owner before the production launch.

## 1. Run locally

Install Node.js 20 or newer, then run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Without environment variables, the app starts in **demo mode**:

1. Open `/book` and create a customer booking.
2. Open `/admin/login`.
3. Click **Enter demo dashboard**.
4. The booking appears in the owner dashboard.
5. Change its status or block a date.

Demo data is stored only in that browser. Production requires Supabase.

## 2. Create the Supabase database

1. Create a Supabase project.
2. Open **SQL Editor**.
3. Copy and run the complete file `supabase/schema.sql`.
4. Open **Authentication → Users → Add user**.
5. Create the real owner account with the owner's email and a strong password.
6. Return to SQL Editor and promote that user:

```sql
update public.profiles
set role = 'owner'
where email = 'OWNER_EMAIL_HERE';
```

Do not place the owner's password in source code, GitHub or `.env` files.

## 3. Configure environment variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in values from **Supabase → Project Settings → API**:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_WHATSAPP_NUMBER=919543102039
```

The public anon key is expected in the browser. Security is enforced by the included database policies. Never expose the Supabase service-role key.

## 4. Production booking workflow

```text
Customer chooses service
        ↓
Padma is confirmed as the single artist
        ↓
Busy and blocked slots are removed
        ↓
Customer enters contact details
        ↓
Database function creates booking atomically
        ↓
Overlapping booking constraint blocks collisions
        ↓
Confirmed booking appears in owner dashboard
        ↓
Owner checks in → starts service → completes booking
```

When a confirmed booking is cancelled, its slot becomes available automatically because cancelled bookings are excluded from the overlap constraint.

## 5. Connect online payments

The current code records a 30% estimated deposit but does not pretend to collect money. To enable real payments:

1. Complete Razorpay merchant verification for the owner.
2. Create a server-only order API route.
3. Open Razorpay Checkout from the confirmation step.
4. Verify the payment signature on the server.
5. Update `payment_status` to `paid` only after server verification.
6. Store Razorpay order/payment IDs in a separate payment table.

Never mark a payment as successful only from a browser callback.

## 6. Deploy to Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Add the three environment variables in **Project Settings → Environment Variables**.
4. Deploy.
5. Test a customer booking and owner login on the deployed URL.
6. Add the deployed booking URL to the Google Business Profile.

Before pushing:

```bash
npm run typecheck
npm run lint
npm run build
```

## Main project structure

```text
app/
  page.tsx                 Home page
  services/page.tsx        Filterable service catalogue
  bridal/page.tsx          Bridal packages and journey
  gallery/page.tsx         Bridal work and testimonials
  rewards/page.tsx         Rewards, appointments and bridal progress
  about/page.tsx           About, hours and contact
  book/page.tsx            Customer booking workflow
  admin/login/page.tsx     Owner authentication
  admin/page.tsx           Owner dashboard
components/
  booking-flow.tsx         Five-step booking interface
  admin-dashboard.tsx      Booking monitoring and availability
  admin-login.tsx          Supabase/demo authentication
lib/
  studio.ts                Business content, services and pricing
  booking-store.ts         Demo/Supabase data adapter
  supabase.ts              Browser client
supabase/
  schema.sql               Tables, seeds, policies and booking functions
public/images/
  padma-logo.png
  padma-bride.png
```

## Update real content

Edit `lib/studio.ts` to change:

- Services and prices
- Durations
- The artist name and role
- Bridal packages
- Published time slots

Edit the `studio` object for phone, address and business hours. Update the matching seed records in `supabase/schema.sql` before creating a new production database.

## Security rules already included

- Customers cannot read the owner booking table.
- Public availability reveals only busy artist/time combinations.
- Only owners/managers can view or update bookings.
- Only owners/managers can block dates.
- Booking creation validates staff, service, working hours and blocked dates.
- A PostgreSQL exclusion constraint prevents overlapping active appointments.
- Admin pages are marked `noindex`.

## Next production improvements

- Replace the low-resolution photographs with original high-resolution work.
- Add explicit customer consent before publishing before/after photographs.
- Connect Razorpay and WhatsApp Business messaging.
- Add staff-specific recurring hours and leave.
- Add audit-log triggers for every admin booking change.
- Add Tamil content after the owner approves the translations.
