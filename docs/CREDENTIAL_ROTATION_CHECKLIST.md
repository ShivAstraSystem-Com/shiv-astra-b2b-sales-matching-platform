# Credential Rotation Checklist (Owner Action Required)

> **Status: PENDING OWNER CONFIRMATION.**  
> **Important:** Do **not** assume any credential has been rotated until **you** confirm it in each provider dashboard. No actual key values are printed or stored in this document or anywhere in this public release directory.

## Confirmed Historical Exposures (Original Private Repository Only)
Read-only scan of the original private repository's Git history detected secret patterns inside:
- **Commit:** `6e534f41`
- **Historical File:** `safety_backup_before_restore.sql`
- **Findings:**
  - `1` × Google API key pattern (`AIza...`)
  - `2` × OpenAI API key patterns (`sk-...`)

> The original `.git/` directory and all backup SQL dumps were **completely excluded** from this public release copy. Never push or publish the original repository history.

## Mandatory Owner Checklist
- [ ] **OpenAI Dashboard:** Locate, **revoke**, and regenerate all API keys created prior to 2026-12-21. Review usage logs for unauthorized spend.
- [ ] **Google Cloud Console:** Locate, **revoke/delete**, and regenerate any affected Google API keys (Gemini / Maps / Places). Restrict new keys by HTTP referrer / IP and API scope.
- [ ] **Database (`DATABASE_URL`):** Confirm production PostgreSQL credentials differ from any local/dev credentials and rotate if ever shared.
- [ ] **Supabase:** Confirm `NEXT_PUBLIC_SUPABASE_ANON_KEY` / project URL are scoped safely (or disabled if unused).
- [ ] **JWT Secret:** Generate a unique ≥ 32-byte random `JWT_SECRET` (`openssl rand -hex 32`) for production; never reuse the local demo secret.
- [ ] **Optional Integrations (if ever used in production):** Rotate `ELEVENLABS_API_KEY`, `OPENROUTER_API_KEY`, `N8N_SECRET_TOKEN` / `N8N_WEBHOOK_SECRET`, `SMTP_PASSWORD`, `R2_ACCESS_KEY_ID` / `R2_SECRET_ACCESS_KEY`, `RAZORPAY_SECRET`, `CASHFREE_SECRET`, `STRIPE_SECRET_KEY`, `PHONEPE_SALT_KEY`, `TURNSTILE_SECRET_KEY`, and `GHCR_TOKEN` (used by the old removed `build-and-push.yml` workflow).
- [ ] **Cloudflare Zero Trust:** Verify origin firewall rules block direct unauthenticated access to `/admin/*` if `TRUST_CLOUDFLARE_ACCESS=true` is enabled in production.
- [ ] **GitHub Organization Security:** Enable Secret Scanning + Push Protection + Dependabot Alerts on `https://github.com/ShivAstraSystem-Com/shiv-astra-b2b-sales-matching-platform`.
