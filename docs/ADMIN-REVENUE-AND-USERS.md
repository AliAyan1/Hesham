# Admin revenue fix + All Users pages (Dec 2026)

## Why admin revenue was wrong (found by reading the code)
1. Revenue never read the `Payment` table, which is where every real checkout (N-Genius, Tabby,
   Tamara, Moyasar) is recorded. It used three side sources instead.
2. Subscription revenue was **estimated from the user's current tier** (Pro = 99, Premium = 299),
   so admin-granted tiers counted as money and real payments with a different price did not.
3. Mentor sessions only counted when `COMPLETED`, although the payment happens at booking.
4. Months were cut with server-local time (UTC on Vercel), not Asia/Riyadh.
5. Total and the 6-month chart came from different loops, so they could not match
   (this is why the bars looked like ~1,400 against a SAR 2,582 total).
6. `/api/admin/analytics` computed a third number from `RecruitmentPayment` only.
7. Refunds were never subtracted.

## What changed
- `src/lib/admin/revenue-ledger.ts` is now the single source for every admin revenue figure.
  Order: PAID `Payment` rows, then legacy `RecruitmentPayment` / completed `MentorSession`
  rows that have no matching `Payment`. Tier-based subscription amounts with no payment record are
  returned as `estimated` and shown in a separate box, not in the totals.
- Month buckets use Asia/Riyadh (`riyadhStartOfMonth`, `riyadhAddMonths`).
- Used by: dashboard cards + chart, revenue page, analytics API + CSV, subscriptions "paid this month".
- Revenue page now shows an error state instead of an endless spinner, and CSV export quotes names.

## All Users
- `/[locale]/dashboard/admin/users` list (search, role, plan, status, verified, sign-up country,
  join dates, sort, pagination, CSV export) and `/users/[id]` detail (account, location and
  sign-ins, subscription and payments, profile / company / mentor, applications, assessments,
  AI interviews, jobs, mentor sessions, timeline).
- API: `GET /api/admin/users/directory` (add `format=csv`), `GET /api/admin/users/[id]`.
  Both admin-only (`requireAdminApi`), the page also calls `ensureAdminPage`.
- Never selects `password`, verification codes, OAuth tokens or reset tokens.
  CSV cells starting with `= + - @` are neutralised.

## Country / last login (no migration)
Sign-up and every sign-in write an `AuditLog` row (`USER_REGISTER` / `USER_LOGIN`, entity `User`)
with country + city from Vercel's `x-vercel-ip-country` / `x-vercel-ip-city` headers.
No schema change, so this is safe to deploy straight away. Only activity after deploy is recorded.

## Not done on purpose
- No database migration was run or created. Nothing touches the production Railway DB.
- No data was changed or backfilled.
