# API Documentation

Every Route Handler present under `app/api/`:

| Method | Path | Auth Requirement | Purpose / Demo Behavior |
| --- | --- | --- | --- |
| `POST` | `/api/chat/send-message` | Public (Rate-limited 20/min/IP) | Chat widget / site guide. Returns labeled simulated response in Demo Mode. |
| `POST` | `/api/leads/create` | Public (+ Turnstile if enabled) | Creates/merges lead + logs contact submission + queues simulated/real notifications. |
| `GET` | `/api/leads/[id]` | `ADMIN`, `SUPER_ADMIN`, or `TEAM` (`leads`) | Fetches a lead with linked voice/chat/contact records. |
| `POST` | `/api/leads/merge` | `ADMIN`, `SUPER_ADMIN`, or `TEAM` (`leads`) | Merges lead data via `createOrMergeLead`. |
| `POST` | `/api/public/payment/order` | Public | Creates internal `PaymentOrder`; returns simulated `demo` order in Demo Mode. |
| `POST` | `/api/blog/track` | Public | Increments `BlogPost.viewCount`. |
| `GET` | `/api/google-reviews` | Public | Returns **mock** preview reviews (not connected to live Google Places). |
| `POST` | `/api/elevenlabs/tts` | Public (Rate-limited 10/min/IP) | Proxies ElevenLabs TTS (`503` in Demo Mode). |
| `POST` | `/api/elevenlabs/stt` | Public (Rate-limited 10/min/IP) | Proxies ElevenLabs STT (`503` in Demo Mode). |
| `POST` | `/api/voice/create-session` | Public (Rate-limited 10/min/IP) | Requests ElevenLabs signed URL (`503` in Demo Mode). |
| `POST` | `/api/webhooks/n8n` | `X-WEBHOOK-SECRET` or `X-N8N-SECRET` (timing-safe) | Ingests n8n chat transcripts/leads (`503` if secret unset, `401` if invalid). |
| `POST` | `/api/webhooks/elevenlabs` | `X-WEBHOOK-SECRET` or `XI-SIGNATURE` (timing-safe) | Ingests ElevenLabs call transcripts/leads (`503` if secret unset, `401` if invalid). |
| `POST` | `/api/admin/ai/test/[provider]` | `SUPER_ADMIN` only | Tests AI provider connectivity (simulated in Demo Mode). |
| `GET` | `/api/admin/analytics/ga4` | `SUPER_ADMIN` only | Fetches GA4 report (returns zeros if unconfigured). |
| `GET` | `/api/admin/analytics/meta` | `SUPER_ADMIN` only | Fetches Meta Pixel event totals (returns zeros if unconfigured). |

Internal mutations (CMS, Sales Match updates, Team Access, Backups, Settings, Uploads) are implemented as Next.js Server Actions under `app/actions/` and protected by `requireAdmin()` or `requireAdminOrTeam()`.
