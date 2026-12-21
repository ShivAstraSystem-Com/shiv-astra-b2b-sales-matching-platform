# Authentication and RBAC

## Role Model
| Role | Table | Cookie | Scope |
| --- | --- | --- | --- |
| `SUPER_ADMIN` (Master Admin) | `User` | `ADMIN_SESSION` | All Admin modules + Configuration, Team Access, Integrations, Payments, Backups, Logs, `/api/admin/*` |
| `ADMIN` (Demo/Standard Admin) | `User` | `ADMIN_SESSION` | Sales Matches, Forms, Leads, WhatsApp, Pages, Page Builder, Media, Layout, Sounds, Authors, Blog |
| `TEAM` | `TeamUser` | `TEAM_SESSION` | Strictly `/team/*` modules present in DB `TeamPermission` rows (`sales_match`, `forms_manager`, `leads`, `email_logs`, `whatsapp`). Blocked from `/admin/*`. |

## Security Guarantees
- **No hardcoded secrets:** `lib/jwt-secret.ts` requires `JWT_SECRET` (≥ 32 chars).
- **No default `SUPER_ADMIN` fallback:** All protected actions fail closed when unauthenticated.
- **No `localStorage` role switching:** Admin sidebar receives role strictly from the verified server session.
- **Password hashing:** Both `User.passwordHash` and `TeamUser.passwordHash` use `bcrypt` (10 salt rounds).
- **Team lockout:** `teamLogin` enforces temporary lockout at 3 failed attempts (5 min) and full lockout at 5+ failed attempts.
- **Demo Mode vs Production:**
  - Local Demo Mode (`DEMO_MODE=true` and `NODE_ENV !== 'production'`): `/admin/login` enables password auth against seeded synthetic `User` rows.
  - Production (`NODE_ENV === 'production'`): Password admin login is actively **refused**. Production relies on `TRUST_CLOUDFLARE_ACCESS=true` behind a verified Cloudflare Zero Trust origin + `MASTER_ADMIN_EMAILS` / `ADMIN_EMAILS` env allowlists.
