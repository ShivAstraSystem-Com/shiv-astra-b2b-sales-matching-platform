# Known Limitations

1. **Manual Matching Only:** No automated complementary supply↔demand scoring/reverse-matching engine exists yet.
2. **Stubbed Proposal Dispatch:** `sendMatchProposal` updates status and logs `SalesMatchActivity` rather than sending real emails or WhatsApp messages.
3. **Partial Payment Gateways:** Only Razorpay has order creation + HMAC signature verification; Cashfree, Stripe, and PhonePe are stubbed/incomplete.
4. **Mock Endpoints:** `/api/google-reviews` and `app/actions/marketing-actions.ts` return mock/in-memory data.
5. **Dual AI Settings Tables:** `AiSettings` and `AgentSettings` coexist with split field reading.
6. **Legacy Schema Models:** `BlogLegacy` and `AuthorLegacy` remain in `prisma/schema.prisma` alongside V2 models.
7. **In-Memory Rate Limiter:** Suitable for single-instance local/demo setups; use Redis/WAF for distributed production scaling.
8. **Production Admin Login:** Local password login is intentionally blocked when `NODE_ENV=production`; production requires Cloudflare Access or an added OIDC provider.
9. **No Open-Source License Chosen Yet:** All rights reserved until the owner selects and commits a `LICENSE` file.
