# SantaElf

SantaElf is a free web app for running Secret Santa with 3 to 20 people. The organizer sends out an invite link and the elves draw names. Everyone opens a Christmas card that tells them who their recipient is, and they can chat with their own Santa, who writes under a secret Christmas alias. Nobody logs in: access comes from private links sent by email.

## Features

- **Groups of 3–20**, each with a budget, currency, signup deadline, exchange date and timezone.
- **No accounts:** to join, people enter a name and email. Instead of a password they get a private link (a capability token). If they lose it, it can be re-sent to the address they registered.
- **Optional organizer approval** of join requests. The database enforces capacity, even when several people join at the same moment.
- **Santa profiles & wishlists:** about me, interests, gift ideas with product links, things I don't want, and notes.
- **Exclusions**, either mutual ("these two shouldn't draw each other") or one-way. The app checks that a draw is still possible before running it.
- **Manual or scheduled drawing**, both going through a single atomic, idempotent drawing service. Once names are drawn, membership is locked.
- **Unique Christmas aliases** (Rudolph, Dasher, … Northstar), assigned securely within each group.
- **Animated Christmas-card reveal.** It can be skipped, it respects reduced motion, and it never redraws.
- **Anonymous messaging** between each Santa and their recipient, with options to mute and report.
- **Audited emergency reveal** of a single participant's assignment, guarded by a one-time code sent by email.
- **Email notifications** through Resend or Gmail, backed by a durable queue with retries. Resend adds protection against duplicate delivery. Locally, emails can be simulated.
- **Privacy by default:** tokens are hashed, responses use strict DTOs, private pages are no-referrer and no-index, the audit log preserves privacy, and data is deleted automatically after the exchange. Details are in [SECURITY.md](SECURITY.md).

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Radix primitives · Lucide icons · Zod · PostgreSQL (Supabase in production, [PGlite](https://pglite.dev) locally) · React Email + Resend or Gmail · Vitest · Playwright.

It's a single Next.js app, and Postgres doubles as the job queue and the rate limiter. For more, read [ARCHITECTURE.md](ARCHITECTURE.md), [PRODUCT.md](PRODUCT.md) and [DESIGN.md](DESIGN.md).

## Run it locally (demo mode, no accounts or keys needed)

You need Node.js 20.9 or newer (22 is recommended).

```bash
npm install
npm run dev
```

Then go to http://localhost:3000. If no environment variables are set, SantaElf starts in **local demo mode**:

- The data is kept in an embedded Postgres (PGlite) in `.data/pglite`. Delete that folder to start fresh.
- **Emails are simulated.** You'll find every one of them, private links and emergency codes included, at **http://localhost:3000/dev/outbox**. The outbox page switches off as soon as real email is configured. It's also off in production builds (`next start` and deployments) unless `ENABLE_DEV_OUTBOX=true` is set, so a deployment missing `RESEND_API_KEY` won't publish everyone's private links.
- Scheduled drawings run whenever the cron endpoint is hit: `curl http://localhost:3000/api/cron/tick`. Outside production, this works without a secret.

Tip: each private link sets a cookie for its participant, so to play several participants on one machine, use private windows or separate browser profiles.

## Configuration

Copy `.env.example` to `.env.local` and set the values you need:

| Variable | Purpose |
|---|---|
| `APP_URL` | The public base URL that emailed links point to, e.g. `https://santaelf.example.com` |
| `DATABASE_URL` | Postgres connection string. Leave it empty to use local PGlite. **Required for a deployment.** |
| `RESEND_API_KEY` | Turns on Resend when `EMAIL_MODE` isn't set. Gmail doesn't need it. |
| `EMAIL_FROM` | The Resend sender, e.g. `SantaElf <santa@yourdomain.com>` (the domain has to be verified). Gmail always sends as `GMAIL_USER`. |
| `EMAIL_MODE` | `simulate`, `resend` or `gmail`. If you name a real provider and its credentials are missing, sending fails rather than quietly falling back to simulation. |
| `GMAIL_USER` | The Gmail address that sends every app email. |
| `GMAIL_APP_PASSWORD` | A Google App Password for that mailbox. Don't ever use your regular Google password here. |
| `EMAIL_DAILY_LIMIT` | Cap on emails sent per day (default 100, the same as Resend's free tier) |
| `CRON_SECRET` | Bearer secret for `GET /api/cron/tick` (`openssl rand -hex 32`) |
| `TRUSTED_IP_HEADER` | The header that holds the client's real IP, used for per-IP rate limits. It has to be one your platform or proxy **overwrites**; clients can forge any other header, `X-Forwarded-For` included. Defaults to `x-real-ip` on Vercel and is unset elsewhere, which puts every client in one shared rate-limit bucket. Set it to `none` to turn it off. |
| `ENABLE_DEV_OUTBOX` | `true` makes `/dev/outbox` available in a production build (for E2E only). Never set it on a real deployment. |

## Tests

```bash
npm test             # unit + integration tests (in-memory Postgres via PGlite)
npm run typecheck
npm run lint
npm run build
npm run test:e2e     # Playwright end-to-end (builds must exist: run `npm run build` first)
```

The integration tests use a real, migrated database. You can also point them at an actual Postgres server, which is what CI does; that also exercises real row locking under concurrency:

```bash
TEST_DATABASE_URL=postgres://postgres:postgres@localhost:5432/postgres npm test
```

## Automated deployment checks

`npm run verify` covers typecheck, lint, the unit and integration tests, a production build and the full Playwright suite. Before the first run, install Chromium with `npx playwright install chromium`. The **CI** GitHub workflow already in the repo runs the same checks on pull requests and on pushes to `main`, plus a separate test run against real Postgres. To start CI by hand, go to **Actions → CI → Run workflow**.

When GitHub gets a successful Production deployment event, the **Deployment check** workflow runs a set of read-only checks. Put your stable site URL in the repository secret `SANTAELF_URL`, for example `https://santa-s-elfs.vercel.app`. The workflow checks the public pages, the security headers, that the development outbox is off, cron authentication, an invite lookup that hits the database, and that the private API turns away anonymous requests. It doesn't send email or create groups. If your hosting integration doesn't emit deployment events, start it from **Actions → Deployment check → Run workflow**.

To run that read-only check from your machine:

```bash
SANTAELF_URL=https://santa-s-elfs.vercel.app npm run test:deployment
```

There's also a delivery rehearsal specific to Resend. It needs two more **GitHub repository secrets**:

| Secret | Value |
|---|---|
| `SANTAELF_TEST_EMAILS` | Three different email addresses you control, separated by commas. Dedicated test inboxes or aliases work best. |
| `SANTAELF_RESEND_READ_KEY` | A Resend API key belonging to the app's Resend team that is allowed to list and retrieve sent emails. A key that can only send won't do. |

To run it, open **Actions → Deployment check → Run workflow** and turn on **rehearsal**. It's manual because it creates a temporary group and sends real email. It covers three participants, wishlist persistence, organizer access through an emailed link, a real scheduled draw, assignment emails and private links, stable reveals, anonymous messages and replies, role isolation, and access recovery. The rehearsal never calls cron on its own, so if the draw passes, your configured scheduler is working. Give the draw up to 20 minutes, plus however long email delivery takes. Leave the existing scheduler on, with its `SANTAELF_URL` and `CRON_SECRET` secrets.

The rehearsal only works with Resend, since it has no way to inspect Gmail delivery. With Gmail, run the read-only deployment check instead, then confirm the emailed links through the website and your test inboxes. What the rehearsal checks is Resend's delivery event, meaning the recipient's mail server accepted the message. It can't tell whether a message landed in the inbox or in spam, so look at the three inboxes yourself. It talks to the HTTP API and reads rendered page responses; browser interactions are covered by the Playwright suite. Successful writes prove the deployed database schema works, but they don't vouch for backups, capacity or every migration.

To rehearse locally, put those three variables in `.env.deployment.local` (git ignores it) and run:

```bash
node --env-file=.env.deployment.local --import tsx scripts/check-deployment.ts rehearsal
```

While it runs, the rehearsal prints fixed progress messages with no identities, assignments, tokens, message bodies or HTTP dumps. Whether it succeeds or hits an ordinary failure, it deletes the group it made, retrying the delete three times. If the process gets killed or the cleanup fails, delete the group named **Deployment check** yourself, using its organizer email, before you run it again. The emails it delivered stay in the test inboxes and in the provider's records. A rehearsal usually sends around 11 emails and is subject to the normal rate limits, and each rerun uses more of your email quota. Don't run it at the same time as a real exchange that's close to the daily cap.

## Sending through Gmail without a custom domain

In Gmail mode, the app sends from a Gmail mailbox you already have, using Nodemailer over TLS (`smtp.gmail.com:465`). You don't need Resend or a custom domain.

1. On the Google account SantaElf should send from, turn on [2-Step Verification](https://myaccount.google.com/security).
2. Create a Google [App Password](https://myaccount.google.com/apppasswords) and name it SantaElf. Give the app that password, never your usual Google login password. Some managed accounts and security setups don't offer App Passwords; [Google's requirements](https://support.google.com/mail/answer/185833) explain when.
3. Under **Vercel → Settings → Environment Variables**, add these for **Production**:

   ```text
   EMAIL_MODE=gmail
   GMAIL_USER=your-sending-account@gmail.com
   GMAIL_APP_PASSWORD=your-google-app-password
   EMAIL_DAILY_LIMIT=100
   ```

4. Save, then redeploy. `EMAIL_MODE=gmail` wins over any leftover `RESEND_API_KEY`. Gmail mode also ignores `EMAIL_FROM` and sends as `SantaElf <GMAIL_USER>`, so an old Resend sender can't get in the way. To try it locally, put the same variables in `.env.local`.
5. Ask for one new private link, then look for it in the inbox and the spam folder. Jobs still pending switch to the new provider on their next retry. Jobs already marked failed need a fresh resend or recovery request.

Every app message comes from this mailbox, so recipients will see its address. Using a Gmail account just for SantaElf keeps that apart from your personal mail. Any email replies land in that mailbox; questions about gifts belong in the app's anonymous chat. Assignment emails still leave out the recipient's name, and notification emails still leave out message bodies.

Gmail enforces sending limits and anti-abuse checks across the whole account. A personal account can usually reach 500 recipients in a rolling day, but regular mailbox use counts toward that, and Gmail may block sending before you get there. SantaElf has its own default cap of 100 emails per rolling 24 hours, shared by all groups. Gmail is fine for a small trial, but delivery and capacity are less predictable than with a transactional email service. [Nodemailer's Gmail guide](https://nodemailer.com/guides/using-gmail) has more.

Resend's idempotency guarantee doesn't exist over SMTP. If the connection drops after Gmail has accepted an email, the retry can send a duplicate. SantaElf gives every job a stable, opaque Message-ID, but there's no promise Gmail will deduplicate on it. A failed send never redraws assignments.

## Email & scheduled drawings

- **Email:** sign up for a free [Resend](https://resend.com) account, verify a sending domain, then set `RESEND_API_KEY` and `EMAIL_FROM`. Emails go into the `email_jobs` table and are sent straight after each action. If a send fails, the cron tick retries it with backoff, up to 5 attempts. Resend protects against duplicates with idempotency keys for as long as it retains them. Gmail goes through SMTP, where a retry can send the same message twice.
- **Cron tick:** `GET /api/cron/tick` with `Authorization: Bearer $CRON_SECRET` runs any scheduled drawings that are due, retries emails and purges expired data. Call it every 5–15 minutes, using any of these:
  - **GitHub Actions** (already set up in `.github/workflows/cron.yml`, every 10 minutes). Add `SANTAELF_URL` and `CRON_SECRET` as repository secrets.
  - **Supabase pg_cron + pg_net:**
    ```sql
    select cron.schedule('santaelf-tick', '*/10 * * * *', $$
      select net.http_get(
        url := 'https://YOUR-APP/api/cron/tick',
        headers := jsonb_build_object('Authorization', 'Bearer YOUR_CRON_SECRET'));
    $$);
    ```
  - **Vercel Cron** (`vercel.json` has a once-a-day backstop, because Hobby plans only allow daily crons).

## Deploying on Vercel

1. **Supabase:** create a project, then copy its *transaction pooler* connection string (port 6543) into `DATABASE_URL`. Run the migrations from your machine:
   ```bash
   DATABASE_URL="postgres://..." npm run db:migrate
   ```
   (Every table has RLS on and no policies, since the app only talks to Postgres from the server. Don't expose the database through client SDKs.)
2. **Email:** either set up Gmail as described above, or verify a domain in Resend and create an API key.
3. **Vercel:** import the GitHub repo, then set `APP_URL`, `DATABASE_URL` and `CRON_SECRET`. For Gmail, also add `EMAIL_MODE=gmail`, `GMAIL_USER` and `GMAIL_APP_PASSWORD`; for Resend, add `RESEND_API_KEY` and `EMAIL_FROM`. Then deploy.
4. **Cron:** so scheduled drawings run on time, add `SANTAELF_URL` and `CRON_SECRET` as GitHub Actions secrets (or use pg_cron instead).

## Free-tier limitations (verify current limits before launch)

- **Resend free:** roughly 100 emails a day and 3,000 a month, plus a per-second rate limit. A draw for 20 people sends 20 emails in one go; SantaElf spaces them out and holds anything past `EMAIL_DAILY_LIMIT` until the next day.
- **Supabase free:** the database quota is small, and a project pauses after it's been inactive for a while. That's fine for something used once a season, but the first request after a pause is slow.
- **Vercel Hobby:** meant for personal, non-commercial use, and cron jobs can run at most once a day (which is why the tick comes from GitHub Actions or pg_cron).
- **GitHub Actions schedules** may run late when GitHub is busy, and they're turned off after 60 days with no activity in the repository.
- A scheduled drawing happens on the first cron tick after the time you picked, so allow for a delay of up to about 10 minutes.

## Project docs

- [PRODUCT.md](PRODUCT.md): product context and users
- [DESIGN.md](DESIGN.md): visual system and UI conventions
- [ARCHITECTURE.md](ARCHITECTURE.md): modules, data model, flows
- [SECURITY.md](SECURITY.md): threat model, privacy controls, retention
- [AGENTS.md](AGENTS.md): guidelines for contributors and coding agents

## Future improvements

- An optional email-verification step, for organizers who want a stronger check on identity.
- Wishlist "claimed" markers that only the Santa can see.
- Support for more languages, including right-to-left.
- A setting that lets organizers avoid two-person loops (A↔B).
- Calendar (.ics) attachments for the exchange date.
- A self-serve "reroll before anyone opens", confirmed by the organizer.
