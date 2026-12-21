# Public Release Exclusion Manifest

Everything listed below was deliberately **excluded** from `shiv-astra-web-public-release` while keeping the original directory (`C:\Users\Ashish Bansal\Music\Shiv Astra\shiv-astra-web`) completely read-only and untouched.

| Excluded Item / Pattern | Reason |
| --- | --- |
| `.git/` (114 commits) | Original Git history contains `safety_backup_before_restore.sql` (commit `6e534f41`) with exposed secret patterns (`GOOGLE_API_KEY`, `OPENAI_KEY`) and private remotes. Excluded completely. |
| `.env`, `.env.local`, `.env.production`, `.env.development`, `.env.snapshot` | Real environment files & credentials. Replaced with sanitized `.env.example` and `.env.demo.example`. |
| `backups/` | 4 local DB dumps, `.env.snapshot`, and copied upload assets. |
| `public/uploads/` | 22 private/test uploaded images and 3× 9 MB MP3 files. Legitimate SVGs and `public/placeholders/` were retained. |
| `node_modules/`, `.next/`, `tsconfig.tsbuildinfo`, `next-env.d.ts` | Generated build & dependency artifacts. |
| `lib/generated/` | Generated Prisma client (regenerated cleanly via `npx prisma generate`). |
| `scripts/*` (196 of 200 files) | One-off debug, fix, dump, restore, emergency, nuke, and inspection scripts. Kept 4 reusable CLI scripts (`backup-cli.ts`, `reindex-search.ts`, `validate-sections.ts`, `sync-library-defaults.ts`) + `demo-start.sh`. |
| `.github/workflows/build-and-push.yml` | Automatic GHCR image push workflow using private `GHCR_TOKEN`. Replaced with verify-only `.github/workflows/ci.yml`. |
| `docker-compose.prod.yml` | Production Coolify/Traefik configuration tied to private infrastructure. |
| `DEPLOYMENT_GUIDE.md`, `ENV_SETUP.md`, original `README.md` | Superseded by complete sanitized documentation suite. |
| `case_study_data.txt`, `deleted_files_log.txt`, `temp_read_marker.txt`, `query` | Scratch/debug artifacts. |
| Raw `npm audit --json` dumps | Stored outside the public release directory in local scratch storage only. |
| Unused npm packages (`rehype-raw`, `@supabase/supabase-js`) | Removed from `package.json` & `package-lock.json` during Phase 16 (0 imports confirmed). |
| `LICENSE` | Intentionally omitted pending owner legal review (see `COPYRIGHT.md` & `LICENSE.PROPOSAL.md`). |
