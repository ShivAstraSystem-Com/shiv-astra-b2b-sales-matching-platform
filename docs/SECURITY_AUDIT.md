# Security Audit (Initial Read-Only Scan — Redacted)

No real credential values are printed in this report.

## Working Tree Findings (Original Project)
- **CRITICAL — Missing app-level Admin auth:** `middleware.ts` only redirected users with `TEAM_SESSION` away from `/admin` and did not block unauthenticated requests. Only 3 of ~30 admin pages inspected `x-admin-email` / `cf-access-authenticated-user-email` headers (spoofable if origin exposed directly).
- **CRITICAL — Unprotected Server Actions & APIs:** 49 of 51 Server Action files had no session verification (`backup-actions.ts`, `git-actions.ts`, `system-actions.ts`, `payment-actions.ts`, `team-management.ts`, `upload-actions.ts`, etc.). `/api/admin/*`, `/api/leads/[id]`, and `/api/leads/merge` lacked authorization checks.
- **CRITICAL — Default `SUPER_ADMIN` fallback actor:** `app/actions/sales-match-actions.ts` returned `{ userId: 'admin', role: 'SUPER_ADMIN' }` when no team session existed.
- **HIGH — Hardcoded JWT fallback secret:** Both `middleware.ts` and `lib/auth-utils.ts` fell back to a static string when `JWT_SECRET` was missing. Local `.env` lacked `JWT_SECRET`.
- **HIGH — Unverified webhooks:** `/api/webhooks/n8n` and `/api/webhooks/elevenlabs` accepted POST payloads with no secret/signature check.
- **HIGH — Unverified payment completion:** `processPaymentSuccess()` marked orders `paid` without verifying gateway signature.
- **HIGH — Shell command interpolation:** `lib/backup-manager.ts` and `lib/git-manager.ts` passed dynamic values (`dbUrl`, `backupId`, `message`) into `execAsync(...)`.
- **HIGH — Turnstile bypass:** `app/actions/contact.ts` wrapped verification in `if (data.turnstileToken)`, allowing omission to skip spam protection. `lib/turnstile.ts` failed open when secret key was missing.
- **HIGH — Stored XSS risk:** `app/(public)/blog/[slug]/page.tsx` enabled `rehypeRaw` on database-backed Markdown content.
- **MEDIUM — Missing rate limiting:** Public AI/voice routes (`/api/chat/send-message`, `/api/elevenlabs/tts`, `/api/elevenlabs/stt`, `/api/voice/create-session`) lacked rate limits.
- **MEDIUM — Upload restrictions:** `app/actions/upload-actions.ts` lacked strict MIME/size allowlist and `path.basename` path-traversal guards.
- **MEDIUM — Middleware matcher bug:** `BLOCKED_PATHS` (`/test`, `/temp`, `/draft`, `/preview`, `/builder-preview`) were never reached because `config.matcher` omitted them.
- **MEDIUM — UI mock role toggle:** `app/admin/admin-sidebar.tsx` toggled `SUPER_ADMIN`/`SALES_TEAM` via `localStorage`.
- **MEDIUM — Hardcoded personal PII:** Personal Gmail addresses, real phone number, and real street address existed in source files.
- **LOW — Mixed domains & insecure HTTP asset:** Multiple domains (`shivastrasystem.com`, `shivastra.com`, `shivastra.in`, `shivastra.web`) and `http://cdn...` default URLs were hardcoded.

## Git History Findings (Original Repository — Redacted)
Full `git log --all -p` scan detected exposed secret patterns in **commit `6e534f41`** inside `safety_backup_before_restore.sql`:
- `GOOGLE_API_KEY`: 1 occurrence (**ROTATE/REVOKE IMMEDIATELY**)
- `OPENAI_KEY`: 2 occurrences (**ROTATE/REVOKE IMMEDIATELY**)

Additional historically committed sensitive filenames found in original history:
- `safety_backup_before_restore.sql`, `master_safe_dump.sql`, `manual_migration.sql`, `migration.sql`, `pricing-dump.json`, `pricing_dump.json`

(Dummy `postgres:postgres@localhost:5432/postgres` in `Dockerfile` build stage commits `36ee4f20` and `1a895f66` is non-secret build placeholder.)

**Action Required by Owner:** Never publish the original repository or its `.git` history. Revoke and rotate the affected OpenAI and Google API keys in their respective provider dashboards. The new public release copy excludes `.git/` completely.
