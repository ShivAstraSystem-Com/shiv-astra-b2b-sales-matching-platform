# External Integrations

All external integrations are **optional** and **disabled or simulated** in Local Demo Mode:

- **SMTP Email (Nodemailer):** Configured via Admin → Integrations. Demo Mode logs `SENT (DEMO)` without network calls.
- **Cloudflare R2 Storage:** Enable with `STORAGE_PROVIDER=r2` and `R2_*` env vars. Defaults to `public/uploads/`.
- **n8n Automation:** Inbound webhook requires `N8N_WEBHOOK_SECRET`; outbound uses `N8N_BASE_URL` (skipped in Demo Mode).
- **AI Providers (OpenAI, Gemini, OpenRouter, Ollama):** Configure API keys via env or Admin → AI Agents. Demo Mode returns simulated responses.
- **ElevenLabs Voice (TTS/STT/ConvAI):** Configure `ELEVENLABS_*` env/settings. Rate-limited proxy routes return `503` in Demo Mode.
- **Payment Gateways:** Razorpay order creation + HMAC-SHA256 verification implemented; Cashfree/Stripe/PhonePe require completion before production use. Demo Mode creates simulated `demo` orders only.
- **Cloudflare Turnstile:** Enabled via Admin → Integrations. Fails closed in non-demo mode when secret is missing.
- **GA4 & Meta Pixel:** Read-only reporting endpoints guarded by `SUPER_ADMIN`.
- **Google Places:** `/api/google-reviews` currently returns mock data; `lib/google-places.ts` is used when DB keys are configured.
