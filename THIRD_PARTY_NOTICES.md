# Third-Party Notices

ShivAstra System does not claim ownership over any third-party software, libraries, fonts, icons, or assets referenced or installed by this project. Each third-party component remains under the license and copyright of its respective owner.

## Key Direct Dependencies (Verified from `package.json` & `node_modules`)

| Package | License | Copyright / Author | Notes |
| --- | --- | --- | --- |
| `next` | MIT | Vercel, Inc. | Core full-stack framework |
| `react`, `react-dom` | MIT | Meta Platforms, Inc. and affiliates | UI rendering library |
| `tailwindcss`, `@tailwindcss/postcss` | MIT | Tailwind Labs, Inc. | CSS framework |
| `typescript` | Apache-2.0 | Microsoft Corp. | Language & compiler |
| `@prisma/client`, `prisma` | Apache-2.0 | Prisma Data, Inc. | ORM & migrations |
| `@aws-sdk/client-s3` | Apache-2.0 | AWS SDK for JavaScript Team | Optional Cloudflare R2 / S3 adapter |
| `@google/generative-ai` | Apache-2.0 | Google LLC | Optional Gemini AI adapter |
| `googleapis` | Apache-2.0 | Google Inc. | Optional GA4 reporting adapter |
| `xlsx` | Apache-2.0 | SheetJS (`0.20.3` official CDN) | Client-side `.xlsx` / `.csv` export only |
| `bcrypt` | MIT | Nick Campbell | Password hashing |
| `jose` | MIT | Filip Skokan | HS256 JWT signing/verification |
| `nodemailer` | MIT-0 | Andris Reinman | Optional SMTP email transport |
| `lucide-react` | ISC | Eric Fennis | UI icons |
| `qrcode.react` | ISC | Paul O'Shannessy | QR rendering component |
| `dotenv` | BSD-2-Clause | dotenv contributors | Environment loading |
| `@dnd-kit/core`, `sortable`, `utilities` | MIT | Claudéric Demers | Drag-and-drop builder UI |
| `commander` | MIT | TJ Holowaychuk | CLI helper |
| `date-fns` | MIT | date-fns contributors | Date formatting |
| `next-themes` | MIT | Paco Coursey | Theme toggling |
| `react-markdown` | MIT | Espen Hovlandsdal | Safe Markdown rendering |
| `react-turnstile` | MIT | Leo Developer | Optional Cloudflare Turnstile widget |
| `recharts` | MIT | recharts group | Charting library |
| `tailwindcss-animate` | MIT | Jamie Kyle | Tailwind animation plugin |
| `uuid` | MIT | uuid contributors | UUID generation |
| `eslint`, `eslint-config-next` | MIT | OpenJS Foundation / Vercel | Linting (dev) |

## Removed Optional / Unused Third-Party Packages
- `facebook-nodejs-business-sdk` (Meta Platform License — non-OSI) was **removed** during Phase 17 after confirming `app/api/admin/analytics/meta/route.ts` uses native `fetch` against the Graph API and never calls the initialized SDK client.
- `rehype-raw` and `@supabase/supabase-js` were **removed** during Phase 16 (0 imports confirmed).

## Fonts & Placeholder Visuals
- **Google Fonts** loaded via `next/font/google` (`Inter`, `Geist`, `Geist_Mono`, `Cinzel`, `Playfair_Display`, `Orbitron`, `Great_Vibes`) are governed by their respective open font licenses (typically SIL OFL 1.1). Verify exact font licenses before bundling font binaries offline.
- **PostgreSQL** (`postgres:15-alpine` in `docker-compose.demo.yml`) is governed by the PostgreSQL License.
- Default SVG icons (`public/*.svg`) originate from standard `create-next-app` scaffolding.

See [docs/THIRD_PARTY_LICENSE_AUDIT.md](docs/THIRD_PARTY_LICENSE_AUDIT.md) for the full compliance review.
