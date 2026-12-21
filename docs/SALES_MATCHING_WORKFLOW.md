# Sales Matching Workflow (Verified Implementation)

## 1. Intake (`/forms/sales`)
Component: `components/sections/forms/sales-form-section.tsx` (`SalesFormMultiStep`)
Action: `app/actions/submit-sales-form.ts` (`submitSalesForm`)

The 7-step intake form collects:
1. **Business Basics:** Business name, city, industry, contact person, role, WhatsApp, email, best time, authorization (plus owner details if submitted by team/sales).
2. **Offerings (Supply):** Multi-tag services/products sold, target customer (`B2B`/`B2C`/`Both`), service area (`Local`/`Pan India`/`City-based`).
3. **Sourcing Requirements (Demand):** `One-time`, `Recurring`, or `Both` — tags, summary, timeline/frequency, budget range, quantity, match consent.
4. **Match Preferences:** Vendor location preference, who handles the match (`owner` vs `team`).
5. **Content Support (Optional):** Platforms, current content status, blocker.
6. **Consent & Verification:** Four mandatory confirmation checkboxes.
7. **Review & Submit:** Turnstile check (when enabled outside Demo Mode) → persists to `SalesFormSubmission` with status `NEW`.

## 2. Review & Pipeline (`/admin/sales-forms/*` & `/team/sales-match`)
- **Statuses:** `NEW` → `IN_REVIEW` → `NEED_CLARIFICATION` / `VERIFIED` → `MATCH_FOUND` / `MATCH_SHARED` / `NO_MATCH` / `REJECTED`.
- **Views:**
  - Dashboard KPIs (`getDashboardKPIs`)
  - Spreadsheet view (`getFlattenedSalesData`, inline field updates, bulk updates, export via `xlsx`)
  - Matches list with status filters
  - Submission detail page with workflow actions, verification notes, and audit trail
  - Workload leaderboard aggregated from `SalesMatchActivity`

## 3. Match Discovery (`searchInternalMatches`)
- **Actual Implementation:** Case-insensitive Prisma substring search across `Lead` (`name`, `email`, `serviceInterest`) and `SalesFormSubmission` (`businessName`, `applicantName`, `city`, `serviceArea`). Returns up to 10 leads + 10 submissions.
- **No Automated Matching Yet:** The platform does **not** currently run an automated supply↔demand reverse-matching algorithm or scoring job. Reviewers manually search and curate complementary matches.

## 4. Proposal Sharing (`sendMatchProposal`)
- **Actual Implementation:** Updates submission status to `MATCH_SHARED` and records a `SalesMatchActivity` entry (`actorUserId`, `actorRole`, `metaJson: { matchId, channel }`).
- **Stubbed Dispatch:** Outbound email/WhatsApp sending inside `sendMatchProposal` itself is a workflow log placeholder. Status transitions via `updateSalesStatus` do invoke `sendSalesEmail` (simulated as `SENT (DEMO)` in Demo Mode) and `triggerSalesWebhook` (skipped in Demo Mode).
