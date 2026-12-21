# Third-Party License Audit

**Audited Project:** ShivAstra — B2B Sales Matching Platform (Public Developer Edition)  
**Owner Brand:** ShivAstra System (`Copyright © 2026 ShivAstra System. All rights reserved.`)  
**Audit Date:** 2026-12-21  

## License Summary of Direct Dependencies (Post-Cleanup)
Unused packages (`rehype-raw`, `@supabase/supabase-js`, `facebook-nodejs-business-sdk`) were removed across Phases 16–17.

| Package | License | Author / Copyright Owner | Type | Risk / Attribution Notes |
| --- | --- | --- | --- | --- |
| `next` | MIT | Vercel, Inc. | Runtime | Standard attribution retained |
| `react`, `react-dom` | MIT | Meta Platforms, Inc. | Runtime | Standard attribution retained |
| `tailwindcss`, `@tailwindcss/postcss` | MIT | Tailwind Labs, Inc. | Dev | Standard attribution retained |
| `typescript` | Apache-2.0 | Microsoft Corp. | Dev | Apache-2.0 notice |
| `@prisma/client`, `prisma` | Apache-2.0 | Prisma Data, Inc. | Runtime | Apache-2.0 notice |
| `@aws-sdk/client-s3` | Apache-2.0 | AWS SDK for JavaScript Team | Runtime (Optional) | Apache-2.0 notice |
| `@google/generative-ai` | Apache-2.0 | Google LLC | Runtime (Optional) | Apache-2.0 notice |
| `googleapis` | Apache-2.0 | Google Inc. | Runtime (Optional) | Apache-2.0 notice |
| `xlsx` | Apache-2.0 | SheetJS (`0.20.3` official tarball) | Runtime | Export-only usage (`cdn.sheetjs.com/xlsx-0.20.3/xlsx-0.20.3.tgz`) |
| `bcrypt` | MIT | Nick Campbell | Runtime | Standard attribution retained |
| `jose` | MIT | Filip Skokan | Runtime | Standard attribution retained |
| `nodemailer` | MIT-0 | Andris Reinman | Runtime (Optional) | Public-domain-equivalent permissive license |
| `lucide-react` | ISC | Eric Fennis | Runtime | Standard attribution retained |
| `qrcode.react` | ISC | Paul O'Shannessy | Runtime | Standard attribution retained |
| `dotenv` | BSD-2-Clause | dotenv contributors | Runtime | BSD-2-Clause notice |
| `@dnd-kit/core`, `sortable`, `utilities` | MIT | Claudéric Demers | Runtime | Standard attribution retained |
| `commander` | MIT | TJ Holowaychuk | Runtime | Standard attribution retained |
| `date-fns` | MIT | date-fns contributors | Runtime | Standard attribution retained |
| `next-themes` | MIT | Paco Coursey | Runtime | Standard attribution retained |
| `react-markdown` | MIT | Espen Hovlandsdal | Runtime | Standard attribution retained |
| `react-turnstile` | MIT | Leo Developer | Runtime (Optional) | Standard attribution retained |
| `recharts` | MIT | recharts group | Runtime | Standard attribution retained |
| `tailwindcss-animate` | MIT | Jamie Kyle | Runtime | Standard attribution retained |
| `uuid` | MIT | uuid contributors | Runtime | Standard attribution retained |
| `eslint`, `eslint-config-next` | MIT | OpenJS Foundation / Vercel | Dev | Standard attribution retained |
| `@types/bcrypt`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `@types/uuid` | MIT | DefinitelyTyped contributors | Dev | Standard attribution retained |

## Non-OSI License Check (Resolved)
- **`facebook-nodejs-business-sdk` (`24.0.1`, Meta Platform License):** **Removed** in Phase 17. Inspection confirmed `app/api/admin/analytics/meta/route.ts` initialized the SDK without calling any SDK methods (it uses native `fetch` directly). Zero non-OSI npm packages remain among direct dependencies.

## Fonts, Containers, & UI Assets
- **Fonts (`next/font/google`):** `Inter`, `Geist`, `Geist_Mono`, `Cinzel`, `Playfair_Display`, `Orbitron`, `Great_Vibes` (loaded from Google Fonts, generally SIL OFL 1.1; verify before offline bundling).
- **Docker Base Images:** `node:20-slim` (Node.js MIT + Debian base packages), `postgres:15-alpine` (PostgreSQL License + Alpine packages).
- **Icons / SVGs:** `public/*.svg` from `create-next-app` scaffolding; `public/placeholders/*.png` retained as generic placeholders.
- **Screenshots:** Original captures of the ShivAstra System local Demo Environment (`docs/screenshots/*.png`), owned by ShivAstra System.

## Contributor / Contractor Assignment Note
Confirm written IP assignment for any external contributors before changing the repository from proprietary (`All Rights Reserved`) to an open-source license.
