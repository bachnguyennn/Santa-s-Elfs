# SantaElf Architecture

## Overview

The whole of SantaElf is one Next.js (App Router) app, written in TypeScript and running on PostgreSQL.

```
Browser ──► Next.js pages (server components read via services)
        └─► /api/* route handlers ──► services (src/server/services, src/server/draw)
                                         └─► Db interface ──► Postgres (Supabase) | PGlite (local demo/tests)
Cron (GitHub Actions / Supabase pg_cron / Vercel cron) ──► GET /api/cron/tick
                                                            ├─ processDueDraws()
                                                            ├─ processEmailJobs() ──► Resend | Gmail SMTP | dev outbox
                                                            └─ retention purge
```

There is no Redis and no separate queue service. Postgres covers all three jobs: the email queue lives in `email_jobs`, rate limits in `rate_limits`, and locking is a `SELECT … FOR UPDATE` on the group row.

## Modules

| Path | Responsibility |
|---|---|
| `src/lib/contracts.ts` | Zod request schemas, response DTOs, error codes and the API route map (safe to import on the client) |
| `src/lib/time.ts` | Formatting, plus conversion between UTC and wall-clock time in the group's timezone |
| `src/server/db/*` | The `Db` interface, the PGlite and postgres.js drivers, and the migration runner |
| `src/server/tokens.ts` | Capability tokens (generate, hash, issue, resolve, revoke) and the `authenticate*` helpers |
| `src/server/auth.ts` | Cookie sessions (`se_p_<participantId>`, `se_o_<groupId>`) feeding the `require*` guards |
| `src/server/http.ts` | The `api()` wrapper for routes: same-origin check, JSON errors, nothing internal leaks out |
| `src/server/rateLimit.ts` | Fixed-window limiter in Postgres, keyed by hashes |
| `src/server/audit.ts` | Audit log that keeps participants' privacy intact |
| `src/server/services/*` | Groups, enrollment, profiles, exclusions, participant/reveal, messaging, emergency |
| `src/server/draw/*` | The pure matching engine, alias assignment, atomic `drawGroup`, and scheduled draws |
| `src/server/email/*` | Queue, worker (retries, backoff, limits), React Email templates, provider |
| `src/server/cron.ts`, `src/server/retention.ts` | The cron tick (authenticated, each step isolated) and the retention purge |
| `src/components/ui/*` | Primitives for the design system |

## Access model (accountless)

- **Invite code** (`/j/<code>`): close to public. Anyone holding it can *look at the invite and ask to join*, and that is all; it never opens private data.
- **Capability tokens**: 256 random bits each, kept in `access_tokens` only as SHA-256 hashes. Each one is scoped by `kind` (`organizer` | `participant`), `group_id` and `participant_id`, runs out after 180 days, and can be revoked.
- **Private links** `/a/<token>` trade the token for an httpOnly, SameSite=Lax cookie, then redirect to a clean URL (`/o/<groupId>` or `/p/<participantId>`). That way the token doesn't stay behind in browser history, screenshots or Referer headers.
- When someone creates or joins a group, the server sets that cookie right away (the "joining session"). After that, getting back in goes through the emailed link or through recovery, and recovery only ever writes to the **registered** address.
- Joining with an email that's already in the group returns `DUPLICATE_EMAIL`. It never hands over the existing profile.

## Group lifecycle

`open` → (draw) → `drawn` → (organizer closes) → `closed`; a group can be deleted at any point (cascade).
Participant statuses move `pending → approved | rejected`, `approved → removed`, and `rejected/removed → approved` (the last only while the group is open). The `participants_guard` trigger enforces these moves. It also enforces the cap of 20 approved participants and the membership lock, and it serializes by locking the group row.

## Drawing

Assignments come from one place only, `drawGroup(db, groupId, { trigger })`, whether the draw is manual or scheduled:
1. Open a transaction and `SELECT … FOR UPDATE` the group. A group that's already `drawn` returns `already_drawn` (idempotent).
2. Load the approved participants (at least 3) and the exclusions.
3. Match. Feasibility comes from bipartite perfect matching; the draw itself is randomized backtracking (crypto RNG), pruned using the matching. We don't claim the result is uniformly distributed.
4. Hand out unique aliases from the pool of 20 names (crypto shuffle).
5. Insert the assignments, set the aliases, set `status='drawn'`, queue the `assignment_ready` emails (one dedupe key per participant), write the audit entry, and commit.
A failed email never touches the assignments. When a scheduled draw fails, it sets `draw_error` and emails the organizer once.

## Messaging

Each assignment (`group_id`, `giver_id`) is one conversation. A message records `sender_role` (`santa` | `recipient`) and never the sender's participant id. On the recipient's side, the API's view of the thread holds only the Santa's alias. Recipients can mute the thread or report it.

## Emergency reveal

The organizer picks one participant. The server opens a challenge and emails a 6-digit code (minted when it's sent) to the organizer's address. The organizer types the code in; it expires after 10 minutes, allows 5 attempts and works once. The server then returns that single recipient and writes an audit event that leaves the recipient out.

## Email

`enqueueEmail()` runs in the same transaction as the state change it belongs to. The worker claims jobs with `FOR UPDATE SKIP LOCKED` and mints access links only at send time. It sends through the Resend REST API or Gmail SMTP, or in simulate mode writes to `dev_outbox`. Failed sends are retried with exponential backoff, up to 5 attempts. For Resend, the job id is the `Idempotency-Key`, and a 409 idempotency conflict means an earlier attempt already went through. The worker also keeps to a daily cap (`EMAIL_DAILY_LIMIT`) and paces sends per second. Gmail goes over TLS on port 465, authenticates with a Google App Password and sends from `GMAIL_USER`. SMTP can't guarantee idempotent delivery: if a timeout hits after the server accepted the message, the retry may produce a duplicate, stable Message-ID or not. Credentials and raw SMTP responses are kept out of job errors and logs.

## Retention

Each group is purged automatically, with all of its participant data, 60 days after the exchange date, or 180 days after it was created if no date was set. Organizers can delete a group straight away.
