# KnowHisWords.com

Understand the Bible, one verse at a time. A desktop-led, fully responsive Bible website: choose a book, chapter and verse, read it in the World English Bible, then open layered explanations according to membership.

This folder is the **Version 1.0 frontend** built against the developer design brief. Every screen in the brief is implemented and works. Sign-in, payments and the admin import are **simulated in demo mode** until the Django REST Framework backend in `../backend` is built. The repo layout is described in the top-level README.

## Stack

| Concern    | Choice                                                                                         |
| ---------- | ---------------------------------------------------------------------------------------------- |
| Framework  | Next.js 16 (App Router, Cache Components, Partial Prerendering), React 19, TypeScript (strict) |
| Styling    | Tailwind CSS 4 with design tokens in `src/app/globals.css`                                     |
| Type       | Fraunces (headings), Literata (Scripture and explanations), Inter (interface), via `next/font` |
| Validation | Zod (all form input is validated on the server)                                                |
| Icons      | lucide-react                                                                                   |
| Quality    | ESLint (next/core-web-vitals + TypeScript), Prettier with the Tailwind plugin                  |

## Getting started

```bash
cd frontend
npm install
cp .env.example .env.local   # then edit values
npm run dev                  # http://localhost:3000
```

Run every script from inside `frontend/`.

| Script                     | What it does                                                      |
| -------------------------- | ----------------------------------------------------------------- |
| `npm run dev`              | Development server                                                |
| `npm run build` / `start`  | Production build and server                                       |
| `npm run check`            | Typecheck, lint and production build (run before every deploy)    |
| `npm run format`           | Format with Prettier                                              |
| `npm run import:scripture` | Rebuild Scripture data from the eBible.org WEB export (see below) |
| `npm run test:acceptance`  | Launch acceptance checks against a running site (see below)       |

### Environment

| Variable                | Purpose                                                                         |
| ----------------------- | ------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`  | Public URL for canonical links, Open Graph and the sitemap                      |
| `NEXT_PUBLIC_DEMO_MODE` | `true` shows the "Preview as" bar and simulates sign-in and payment             |
| `SESSION_SECRET`        | 32+ character secret for signing the session cookie (required when demo is off) |

## Reviewing the design

In demo mode, a **"Viewing as…"** button sits at the bottom right of every page. Use it to switch between:
Visitor, Free member, Premium, Premium (cancelled), Payment failed and Admin. Any email and password (8+ characters) also work on the sign-in and register forms.

Key journeys to try:

1. **Visitor → verse → register → back to the verse**: open `/bible/genesis/1/3`, choose _Register free_, create an account and you land back on Genesis 1:3 with the simple explanation open.
2. **Free → upgrade → checkout → back as premium**: on any published verse, use the upgrade prompt, confirm the renewal terms, complete the test payment and return to the same verse with every layer unlocked.
3. **Failed payment**: choose _Simulate a declined card_ on the test checkout.
4. **Cancellation**: Account → Subscription → Cancel. Access continues until the end of the paid period.
5. **Admin**: switch to Admin and open `/admin` for import, column mapping, the validation report, review and publish, and members.

Published sample verses: Genesis 1:1, Genesis 1:3, Psalm 23:1, Proverbs 3:5, Isaiah 40:31, John 3:16, Romans 8:28, Philippians 4:13. Every other verse shows its Scripture with a clear "explanations are on their way" message. The sample explanations are labelled as such and must be replaced by the reviewed workbook content.

## Project structure

Everything for the website lives in this folder. Until the Django backend is ready, `src/lib` and `src/data` stand in for it: they simulate sign-in, payments and content so every screen works.

```
next.config.ts                Security headers
.env.example                  Copy to .env.local
public/brand/                 Logo files
scripts/
  import-scripture.mjs        Repeatable WEB import: validates, then writes src/data (never duplicates)
tests/acceptance/             End-to-end launch checks (see below)
src/
  proxy.ts                    Real 404s for bad verse URLs, real redirects for /account and /admin
  app/
    layout.tsx                Fonts, default metadata, skip link
    (site)/                   Public site with header, footer and demo bar
      page.tsx                Homepage: hero selector, layers, how it works, access table, pricing, FAQ
      bible/                  /bible, /bible/[book], /bible/[book]/[chapter]
        [book]/[chapter]/[verse]/page.tsx   The one reusable verse template (SEO URL per verse)
      pricing/  checkout/  account/  privacy/  terms/  contact/
    (auth)/                   Split-screen auth: sign-in, register, forgot/reset password, check email
    admin/                    Restricted area (role checked on the server in admin/layout.tsx)
    test-checkout/            Demo stand-in for the hosted payment page (takes no card details)
    api/verses/[book]/[chapter]/[verse]/route.ts   Entitlement-filtered JSON API
    sitemap.ts  robots.ts  not-found.tsx  icon.png  apple-icon.png
  components/
    ui/          Button, Field, Alert, Badge, Logo, SubmitButton
    layout/      Header, footer, account menu, mobile nav, demo bar
    verse/       VerseSelector + accessible Picker, layer cards, verse band
    marketing/   Hero, open Bible, layer showcase, steps, access table, plan cards, FAQ
    auth/  account/  checkout/  admin/  legal/  seo/
  lib/
    auth/        Signed-cookie session, session token (shared with the proxy), server actions, Zod schemas
    billing/     Plans and prices, checkout and subscription actions
    content/     layers.ts (the access matrix) and verse-content.ts (data access layer)
    bible/       Book structure, reference parsing and validation, Scripture loading
    contact/     Contact form action
    admin/       Mock admin data (replace with API calls)
    site.ts  navigation.ts (safe return paths)  utils.ts
  data/
    bible/books.json          66 books with chapter and verse counts (generated)
    scripture/*.json          WEB text per book (generated)
    content/sample-explanations.ts   Sample content for design review
```

## How the brief's rules are enforced

- **Cascading selection**: chapters and verses come from the real WEB structure. Child controls stay disabled until their parent is chosen and reset when it changes. Verses the WEB omits (e.g. Acts 8:37) can't be selected. Invalid URLs return a real 404: `src/proxy.ts` checks the reference before the page starts streaming, because a streamed page can't change its status afterwards.
- **Premium stays on the server**: `src/lib/content/verse-content.ts` decides what each reader may see and returns locked layers **without their text**. The page, the React payload and `/api/verses/...` never contain content the reader hasn't paid for. Locked cards show placeholder bars only.
- **Return to the verse**: the chosen verse travels as `?next=` through register, sign-in and checkout. `src/lib/navigation.ts` accepts only same-site paths, which prevents open redirects.
- **SEO**: one template per verse with a unique title, description and canonical URL, plus breadcrumb structured data. Published verses are prerendered and listed in `sitemap.xml`. Verses without published explanations are `noindex`. Admin, account and checkout pages are excluded in `robots.txt`.
- **Accessibility**: keyboard-operable pickers (arrows, Home/End, type-ahead, Escape), live announcements as the selection changes, visible focus, labelled form errors, a skip link and reduced-motion support.
- **Private areas**: `src/proxy.ts` redirects signed-out readers away from `/account` and non-admins away from `/admin` with a real HTTP redirect. The layouts repeat the check on the server.
- **Security headers**: set in `next.config.ts` (HSTS, nosniff, frame denial, referrer and permissions policies).

## Acceptance tests

`tests/acceptance/run.mjs` works through the brief's launch checklist in a real browser (installed Chrome via `playwright-core`), and over raw HTTP where the server's output itself is under test. The 45 checks cover navigation, content, free access, premium access and content security, billing, SEO, mobile and accessibility, and admin and operations.

```bash
npm run dev                                   # or: npm run build && npm start
npm run test:acceptance                       # BASE=http://localhost:3000 by default
BASE=https://staging.example.com REPORT=tests/acceptance/last-run.md npm run test:acceptance
```

The premium checks read the sample explanations and confirm their text never reaches readers who aren't entitled to it, whether in the page HTML, the React payload or the API. Run the suite against the production build before every release: some behaviour, such as status codes for streamed pages, only shows there.

## Connecting the Django backend

| Area            | Now (demo)                                        | To connect                                                                                                                                                                                                                  |
| --------------- | ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Content         | `src/data/content/sample-explanations.ts`         | Database table keyed by `book/chapter/verse`. Swap the query inside `getPublishedRecord()` only.                                                                                                                            |
| Workbook import | Admin screens with mock data                      | Server-side parser (e.g. SheetJS) using the saved column mapping. Validate duplicates, missing fields, invalid references and WEB mismatches, then upsert on the unique key. Publish only reviewed rows.                    |
| Auth            | `src/lib/auth/actions.ts` accepts any credentials | Auth provider (e.g. Auth.js or Supabase Auth) with email verification and password reset emails. Keep `getSession()` / `getTier()` as the interface.                                                                        |
| Payments        | `/test-checkout` simulates the result             | Stripe Checkout with hosted pages and the Customer Portal. Grant premium **only** from verified webhooks (`checkout.session.completed`, `invoice.paid`, `invoice.payment_failed`, `customer.subscription.updated/deleted`). |
| Rate limiting   | None                                              | Add at the edge or in route handlers for sign-in, register, contact and the API.                                                                                                                                            |

When the backend is live, set `NEXT_PUBLIC_DEMO_MODE=false`. That hides the preview bar and disables `/test-checkout`.

## Updating Scripture

Scripture is generated from the public-domain WEB "verse per line" export at <https://ebible.org/Scriptures/eng-web_vpl.zip>:

```bash
npm run import:scripture -- path/to/eng-web_vpl.txt
```

The script stops with a report if it finds a duplicate reference or malformed line, and overwrites the generated files so re-running never duplicates data.

## Deployment

Any Node.js host that supports Next.js 16 works. Vercel is the simplest:

1. Push this repository to GitHub and import it in Vercel. Set **Root Directory** to `frontend`.
2. Set `NEXT_PUBLIC_SITE_URL` (and `SESSION_SECRET`) in the project settings.
3. Deploy. HTTPS, CDN caching and preview deployments are automatic.

Run `npm run check` before each deploy.
