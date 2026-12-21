# Contributor Guide

See [../CONTRIBUTING.md](../CONTRIBUTING.md) and [../CODE_OF_CONDUCT.md](../CODE_OF_CONDUCT.md).

## Key Engineering Conventions
- **Server Actions:** Always begin sensitive actions with `await requireAdmin()`, `await requireAdmin({ masterOnly: true })`, or `await requireAdminOrTeam(moduleKey)`.
- **API Routes:** Use `isAuthorizedRequest(...)` for protected routes and `timingSafeEqual` for webhooks.
- **Demo Safety:** Gate any new external API call, email send, payment call, or destructive disk operation behind `isDemoMode()` / `isExternalIntegrationsDisabled()`.
- **No Secrets or PII:** Use `@example.test` emails and `+91 0000000000` placeholder numbers in code, tests, and seeds.
- **Verification:** Run `npm test`, `npm run typecheck`, `npm run lint`, and `npm run build` before opening a PR.
