# Project Inventory (Initial Read-Only Audit)

- **Original Path (Read-Only):** `C:\Users\Ashish Bansal\Music\Shiv Astra\shiv-astra-web`
- **Original Git Baseline:** Branch `main`, HEAD `b7867bc601d7b6ddb00978f0d803162794582da6` (114 commits, 0 uncommitted changes, 0 tags)
- **Public Release Copy Path:** `C:\Users\Ashish Bansal\Music\Shiv Astra\shiv-astra-web-public-release`
- **Framework Verified:** Next.js `16.1.1`, React `19.2.3`, TypeScript `5`, Tailwind CSS `4`, Prisma `5.22.0`, PostgreSQL.

## Directory Summary (Original vs Release Copy)
| Directory | Original Status | Release Copy Status |
| --- | --- | --- |
| `app/` | Public, Admin, Team, 51 Server Actions, 15 API routes | Retained & security-hardened (plus `/admin/login` and `admin-auth.ts`) |
| `components/` | Admin tables, sections (restored/lib/studio/landing/ltm/cs), section-kit, visuals | Retained (plus `DemoModeBanner`; mock role toggle & hardcoded actor removed) |
| `hooks/` | `use-audio-recorder.ts`, `use-speech-recognition.ts` | Retained |
| `lib/` | Prisma, auth, backup, git, n8n, notifications, turnstile, search, whatsapp | Retained & hardened (plus `jwt-secret.ts`, `demo-mode.ts`, `admin-auth.ts`, `rate-limit.ts`) |
| `lib/generated/` | Generated Prisma client | Excluded (regenerated via `prisma generate`) |
| `prisma/` | `schema.prisma`, 12 migrations, `seed-templates.ts` | Retained + additive `User` auth migration + `seed-demo.ts` |
| `public/` | 5 SVGs, 4 placeholder PNGs, `uploads/` (22 private/test files) | SVGs & placeholders retained; `public/uploads/` excluded |
| `scripts/` | 200 one-off/debug/restore/fix/seed scripts | Curated to 4 reusable scripts + `demo-start.sh` |
| `backups/` | 4 local DB dumps + `.env.snapshot` + uploaded copies (~37 MB each) | **Excluded completely** |
| `.git/` | Original 114-commit history (contains historical SQL dump secrets) | **Excluded completely** |
| `.github/` | Uncontrolled `build-and-push.yml` (GHCR push on `main`) | Replaced with verify-only `ci.yml`, `dependabot.yml`, templates |
| `tests/` | Did not exist in original | Added `tests/security-and-demo.test.mjs` |
| `docs/` | Did not exist in original | Added complete audit, product, technical, and demo docs |
| `LICENSE` | Did not exist in original | Pending owner decision (not added) |
