# Database Architecture

Schema source: `prisma/schema.prisma` (PostgreSQL, 13 migrations including `20261221000000_add_user_auth_fields`).

```mermaid
erDiagram
    User ||--o{ SalesFormSubmission : assignedTo
    TeamUser ||--o{ SalesFormSubmission : assignedToTeam
    TeamUser ||--o{ TeamPermission : has
    TeamUser ||--o{ TeamAuditLog : writes
    SalesFormSubmission ||--o{ SalesMatchActivity : tracks
    Lead ||--o{ ContactSubmission : logs
    Lead ||--o{ ChatConversation : links
    Lead ||--o{ VoiceSession : links
    Page ||--o{ Section : contains
    Page ||--o{ PageVersion : snapshots
    Page ||--o{ SearchIndex : indexedIn
    Author ||--o{ BlogPost : writes
    Topic ||--o{ BlogPost : categorizes
```

## Key Model Groups
- **B2B Sales Matching:** `SalesFormSubmission` (stores extracted fields + `formDataJson` + `matchDataJson` + `auditLogJson`), `SalesMatchActivity`, `SalesFormEmailTemplate`, `SalesFormEmailLog`, `SalesFormWebhookLog`.
- **Leads & Conversations:** `Lead`, `ContactSubmission`, `ChatConversation`, `VoiceSession`.
- **Auth & RBAC:** `User` (`ADMIN` / `SUPER_ADMIN`, optional `passwordHash` for local demo, `isActive`), `TeamUser` (lockout counters + `passwordHash`), `TeamPermission` (unique `(teamUserId, moduleKey)`), `TeamAuditLog`.
- **CMS & SEO:** `Page`, `PageVersion`, `Section`, `SectionTemplate`, `MediaAsset`, `SearchIndex`, `GlobalSettings`, `ThemeSettings`, `HeaderSettings`, `FooterSettings`, `SeoSettings`, `GlobalSoundSettings`, `PageSound`.
- **Blog V2 (+ Legacy):** `Author`, `BlogPost`, `Topic` (active); `BlogLegacy`, `AuthorLegacy` (retained for backward schema compatibility).
- **Integrations & Ops:** `IntegrationSettings`, `PaymentSettings`, `PaymentOrder`, `AnalyticsSettings`, `NotificationSettings`, `NotificationLog`, `SystemLog`, `WebhookLog`, `AgentSettings`, `AiSettings`, `ElevenLabsSettings`, `WhatsAppMessageOverride`, `WhatsAppButtonRegistry`.
