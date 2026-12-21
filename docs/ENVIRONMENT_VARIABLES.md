# Environment Variables Reference

See `.env.example` (self-hosted) and `.env.demo.example` (local demo).

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | **Yes** | PostgreSQL connection string (demo seeding requires localhost + `demo`/`test` in DB name) |
| `NEXT_PUBLIC_APP_URL` | **Yes** | Canonical public base URL |
| `JWT_SECRET` | **Yes** | HS256 signing secret (minimum 32 characters; no fallback) |
| `DEMO_MODE` | No (`false`) | Must be `"true"` with `NODE_ENV !== "production"` for local demo auth & mocks |
| `DISABLE_EXTERNAL_INTEGRATIONS` | No | Forces outbound emails/webhooks/external APIs off |
| `TRUST_CLOUDFLARE_ACCESS` | Prod only | Set `"true"` only behind verified Cloudflare Zero Trust Access |
| `MASTER_ADMIN_EMAILS` | Prod CF mode | Comma-separated `SUPER_ADMIN` emails |
| `ADMIN_EMAILS` | Prod CF mode | Comma-separated `ADMIN` emails |
| `STORAGE_PROVIDER` | No (`local`) | `local` or `r2` |
| `R2_ENDPOINT`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`, `R2_PUBLIC_BASE_URL` | Optional | Cloudflare R2 media storage |
| `N8N_WEBHOOK_SECRET`, `ELEVENLABS_WEBHOOK_SECRET` | Optional | Required for inbound webhook auth (`503` if unset) |
| `N8N_BASE_URL`, `N8N_AI_WEBHOOK_URL`, `N8N_AI_AUTH_TOKEN` | Optional | Outbound n8n automation |
| `OPENAI_API_KEY`, `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `OLLAMA_BASE_URL` | Optional | AI chat providers |
| `ELEVENLABS_API_KEY`, `ELEVENLABS_AGENT_ID` | Optional | Voice TTS/STT/ConvAI |
| `PHONEPE_MERCHANT_ID`, `PHONEPE_SALT_KEY`, `PHONEPE_SALT_INDEX` | Optional | PhonePe payment initiation |
| `GOOGLE_MAPS_API_KEY` | Optional | Google Places / Maps |
| `POSTGRES_PASSWORD` | Docker Compose | Password for local `docker-compose.yml` Postgres service |
