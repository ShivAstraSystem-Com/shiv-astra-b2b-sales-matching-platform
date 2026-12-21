# Feature Matrix

| Feature | Category | Status | Details |
| --- | --- | --- | --- |
| 7-step B2B requirement form | Core | Implemented | Validates steps, drafts to localStorage, saves `SalesFormSubmission` |
| Sales Match KPI dashboard & status workflow | Core | Implemented | Status transitions, notes, assignments, activity logs |
| Spreadsheet view & bulk operations | Core | Implemented | Inline updates, filters, `xlsx` export |
| Manual internal match search | Core | Implemented | Substring query across `Lead` and `SalesFormSubmission` |
| Automated bidirectional matching algorithm | Core | **Planned** | Not implemented in current codebase |
| Direct match proposal email/WA dispatch | Core | **Mock / Partial** | `sendMatchProposal` logs `SalesMatchActivity` only |
| Team Portal with lockout & RBAC | Core | Implemented | `TeamUser`, `TeamPermission`, `TeamAuditLog` |
| Admin / Master Admin RBAC | Core | Implemented | `ADMIN_SESSION` in Demo Mode; `TRUST_CLOUDFLARE_ACCESS` in prod |
| Dynamic CMS & Page Builder | Supporting | Implemented | `Page`, `PageVersion`, `Section`, `SectionTemplate` |
| Blog V2, Authors, Topics, RSS | Supporting | Implemented | Editorial workflow, sanitized Markdown, view tracking |
| Media Library (local / R2) | Supporting | Implemented | Allowlisted MIME types, 10 MB limit, path guard |
| Lead CRM & Contact Form | Supporting | Implemented | Merge by email/phone, Turnstile check |
| Email Templates & Auto-Reply | Optional | Demo-Simulated | SMTP via Nodemailer; logged as `SENT (DEMO)` locally |
| Payment Gateways | Optional | Partial / Demo-Simulated | Razorpay order + HMAC verification; Cashfree/Stripe/PhonePe stubbed |
| AI Assistant / Site Guide | Optional | Demo-Simulated | Multi-provider router; returns labeled mock in Demo Mode |
| ElevenLabs TTS/STT/ConvAI | Optional | Disabled in Demo | Rate-limited proxy routes; requires API key |
| n8n Inbound/Outbound Webhooks | Optional | Disabled in Demo | Timing-safe secret check on inbound webhooks |
| Google Reviews API | Legacy | **Mock** | Hardcoded preview reviews |
| Webinar / Referral Actions | Legacy | **Mock** | In-memory arrays |
| Local Backup / Git Backup | Operations | Disabled in Demo | `execFile` hardened; read-only in Demo Mode |
