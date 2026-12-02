# Security & Privacy

SantaElf holds email addresses, private gift assignments and anonymous conversations, and it has no user accounts. This page covers the threat model, the controls we rely on, and where those controls stop.

## Reporting a vulnerability

Don't open a public issue. Instead, file a private security advisory on the GitHub repository (Security → Report a vulnerability).

## What we protect

| Asset | Who may see it |
|---|---|
| Who gives to whom (assignment) | Each giver sees **only their own** recipient. Through the audited emergency flow, the organizer can reveal the recipient of **one** participant. Nobody else can see it. |
| A Santa's alias ↔ real identity | Only that Santa. Recipients see nothing but the alias. |
| Profiles & wishlists | The participant, and once names are drawn, their own Santa. |
| Participant emails | The participant and the organizer. |
| Messages | The two people in a single giver→recipient pair. |

## Access model

- **There are no accounts and no passwords.** People get in with *capability links*. Each link carries a random 256-bit token (`crypto.randomBytes(32)`) that we store only as a SHA-256 hash. A token is scoped by role (`organizer` / `participant`), group and participant, expires after 180 days and can be revoked; removing a participant revokes theirs immediately.
- A link opens `/a/<token>`. That route swaps the token for an `httpOnly`, `SameSite=Lax` cookie (also `Secure` in production) and redirects to a URL with no token in it. Private routes send `Referrer-Policy: no-referrer`, `X-Robots-Tag: noindex` and `Cache-Control: no-store`. Pages load no third-party scripts and refuse to be framed. Every response includes a Content-Security-Policy with `default-src 'self'`, no third-party origins, `object-src 'none'` and `frame-ancestors 'none'`. Scripts still need `'unsafe-inline'`, because Next.js boots with inline scripts and we don't use nonces. So the CSP restricts *where* code may load from; it doesn't fully stop an injected inline script. Our main XSS defence is still React's escaping, and user content never goes through `dangerouslySetInnerHTML`.
- The **invite link** (`/j/<code>`) is not a credential. All it does is show the public invite and let someone request to join. It never reveals participant names or assignments.
- Each organizer API route checks for an organizer token belonging to *that* group, and each participant route checks for a participant token belonging to *that* participant. Every service query is scoped to the authenticated group or participant.
- Any request that changes state must carry a same-origin `Origin` header. A missing, cross-site or opaque `null` origin gets a 403. That's extra CSRF defence on top of SameSite cookies. Request bodies must be JSON, and Zod validates them.

## Anonymity guarantees (and limits)

- A message stores `sender_role` (`santa` / `recipient`) against the assignment pair and never a sender participant id. The recipient's thread API returns the message text and the Santa's alias, nothing more. Tests check that the Santa's name, email and id don't appear in any response the recipient gets.
- The server assigns aliases at draw time, picking from a pool of 20 names with a cryptographically secure shuffle. Within a group each alias is unique, and a database trigger keeps it from changing.
- An assignment email never names the recipient. A message notification email carries no message text and no names, and it has no Reply-To, so replying by email can't get around the anonymity.
- For each participant, the organizer dashboard shows whether they've opened their card and the status of their latest *membership/assignment* email. Message notifications are left out on purpose. An organizer who is also a participant could otherwise reply to their own Santa and see whose "last email" changed.
- Audit events and logs record ids and event types and nothing else: no names, emails, tokens, message bodies or assignment targets. For an emergency reveal, the audit entry notes which participant was revealed, but not whom they drew.
- **Limits:** in a small group, people can sometimes work out who their Santa is from writing style, timing or the gift. SantaElf doesn't promise mathematically guaranteed anonymity, and it can't. The organizer's emergency reveal is a deliberate exception, and it's logged.

## Accountless enrollment: impersonation & unwanted email

To join, you give a name and an email, and neither is verified. That's a product requirement. Here are the risks it brings and how we handle each:

| Risk | Mitigation |
|---|---|
| Someone joins using another person's email | Organizer approval is available as an option. The organizer sees every participant and can remove any of them. The address's real owner gets a welcome email, which tells them it happened. |
| Someone claims an existing profile by re-entering its email | The request fails with `DUPLICATE_EMAIL` and no token is issued. The only way back into a profile is a link sent **to the registered address**. |
| Using SantaElf to spam arbitrary addresses | Joining is rate limited per client and per invite, and recovery per email and per IP. There's a honeypot field, a per-organizer limit on creating groups, and a global daily email cap. Apart from names and group names, emails contain no free text an attacker controls. |
| Leaking private data to an unverified address | A welcome email holds only that person's own private link. Assignments aren't sent until the organizer draws (and, if approval is on, approves people). |
| Account/membership enumeration via recovery | Recovery gives the same response every time. (Joining with an email that's already registered does reveal that it's registered in *that* group. We accept that trade-off so the user gets a clear message.) |

### Rate limits and client IPs

Rate limits are fixed windows in Postgres, keyed by a hash, so no raw IP or email is stored. The "client" part of a key is taken **only** from `TRUSTED_IP_HEADER`, a header the hosting platform overwrites (on Vercel the default is `x-real-ip`). By default we never trust `X-Forwarded-For`, since a client can set it to anything and get a fresh quota on every request. With no trusted header, as when self-hosting behind an unknown proxy, every client shares a single bucket. The limits can't be bypassed then, but one noisy client can use up a limit such as joining (10 per 10 minutes) for everyone. Configure the header for your proxy.

## Data integrity

- Postgres enforces all of the following. Each email appears once per group. A group has at most 20 approved participants; the trigger serializes on a lock of the group row, so concurrent joins and approvals are safe. Membership transitions must be valid, and membership locks once names are drawn. Each giver has one recipient and each recipient one giver. Nobody is assigned to themselves. Composite foreign keys block assignments and exclusions that cross groups. Assignments and aliases can't change.
- A drawing runs in one transaction that holds the group row lock, and repeated or concurrent draw requests are idempotent. Email delivery is separate from the draw, so a failed send never causes a redraw.
- Supabase: every table has Row Level Security turned on with no policies. That includes the migration runner's own `schema_migrations` table since migration 0002, and a test asserts that no table is missing RLS. As a result, the public `anon`/`authenticated` API roles can't read anything. The app only connects from the server, and no database key ever reaches the browser.

## Emergency reveal

The organizer chooses one participant. The server emails a 6-digit code to the organizer's address. The code is generated at send time and stored hashed; it expires after 10 minutes, allows 5 attempts and works once, and each group gets at most 5 challenges an hour. When the code checks out, the server returns that participant's recipient and nothing else, and writes an audit event. There's no way to "reveal all".

## Retention

The scheduled cleanup deletes each group and all the personal data tied to it 60 days after the exchange date, or 180 days after the group was created if no date was set. Organizers can delete a group immediately whenever they like. In demo mode, simulated emails are purged after 7 days. Records of sent email jobs are purged after 30 days.

## Local demo outbox

In simulate mode, every email goes into `dev_outbox` and appears at `/dev/outbox`, private links and emergency codes included. For that reason the page is served only outside production builds, unless someone explicitly sets `ENABLE_DEV_OUTBOX=true`, which the E2E tests do. If a production deployment is missing `RESEND_API_KEY`, it quietly simulates email, but it does **not** expose the outbox.

## Secrets

Nothing secret is committed: `.env*` is git-ignored, and `.env.example` contains placeholders only. `DATABASE_URL`, `RESEND_API_KEY`, `GMAIL_USER`, `GMAIL_APP_PASSWORD` and `CRON_SECRET` stay on the server and never end up in client bundles. The env, db and auth modules carry `server-only` guards, and we confirmed this by grepping the production client bundle. At the last review (2026-11-17), `npm audit --omit=dev` found no advisories in production dependencies. The advisories that remain (a picomatch ReDoS) only affect dev tooling (ESLint, Vite/Vitest). The cron endpoint requires `Authorization: Bearer $CRON_SECRET` and compares it in constant time.
