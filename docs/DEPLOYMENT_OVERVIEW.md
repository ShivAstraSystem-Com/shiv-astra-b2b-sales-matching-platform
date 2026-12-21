# Deployment Overview (Self-Hosted)

This public repository does **not** include production deployment pipelines, GHCR publishing workflows, or production credentials.

## High-Level Self-Hosting Checklist
1. Build with the included multi-stage [Dockerfile](../Dockerfile) (standalone Next.js output + `postgresql-client-17`).
2. Provision a managed or dedicated PostgreSQL 15+ database and run `npx prisma migrate deploy`.
3. Configure strong random `JWT_SECRET` (≥ 32 characters) and ensure `DEMO_MODE=false` and `NODE_ENV=production`.
4. Mount persistent storage for `public/uploads/` (or configure Cloudflare R2 via `STORAGE_PROVIDER=r2`) and `backups/local/` if local backups are used.
5. Enforce HTTPS termination and configure Cloudflare Access (`TRUST_CLOUDFLARE_ACCESS=true`, `MASTER_ADMIN_EMAILS`, `ADMIN_EMAILS`) or an external identity provider for `/admin/*`.
6. Configure `N8N_WEBHOOK_SECRET` and `ELEVENLABS_WEBHOOK_SECRET` before enabling webhooks.
7. Run `npm test`, `npm run typecheck`, `npm run build`, and rotate all API keys periodically.
