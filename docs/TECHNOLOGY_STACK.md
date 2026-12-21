# Technology Stack (Verified)

- **Frontend / Full-Stack Framework:** Next.js `16.1.1` (App Router, `standalone` output), React `19.2.3`, TypeScript `5`
- **Styling & UI:** Tailwind CSS `4`, `@tailwindcss/postcss`, `lucide-react` `0.562.0`, `next-themes` `0.4.6`, `@dnd-kit/*`
- **Database & ORM:** PostgreSQL (`postgres:15-alpine` in Docker demo), Prisma `5.22.0` (custom output `lib/generated/prisma-client`)
- **Authentication & Security:** `jose` `6.1.3` (HS256 JWT), `bcrypt` `6.0.0`, Node `crypto` (`timingSafeEqual`, HMAC-SHA256), `react-turnstile` `1.1.4`
- **Content & Visualization:** `react-markdown` `9.1.0`, `recharts` `3.6.0`, `xlsx` `0.18.5`, `date-fns` `4.1.0`, `qrcode.react` `4.2.0`
- **Optional External SDKs:** `@aws-sdk/client-s3` `3.966.0`, `nodemailer` `7.0.12`, `@google/generative-ai` `0.24.1`, `googleapis` `169.0.0`, `facebook-nodejs-business-sdk` `24.0.1`, `@supabase/supabase-js` `2.91.1`
- **Testing & Tooling:** Node.js built-in test runner (`node --test`), ESLint `9`, `eslint-config-next` `16.1.1`, Docker Compose v2
