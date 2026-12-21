# System Architecture Diagrams

All diagrams below reflect the **verified actual implementation** of the ShivAstra Public Developer Edition. Labels explicitly distinguish **Implemented**, **Demo-Simulated**, **Partial/Mock**, and **Planned** components.

---

## 1. System Architecture

```mermaid
flowchart TD
    Browser["Client Browser (Public / Admin / Team)"] --> MW["middleware.ts (RBAC, Path Blocks, x-pathname)"]
    MW -->|Public| Pub["app/(public)/* (CMS Home, Blog, /forms/sales, /contact)"]
    MW -->|"/admin/* (JWT or CF Access)"| Admin["app/admin/* (ADMIN / SUPER_ADMIN)"]
    MW -->|"/team/* (TEAM_SESSION JWT)"| Team["app/team/(portal)/* (Module-Scoped TEAM)"]
    MW -->|"/api/admin/* (SUPER_ADMIN)"| AdminAPI["app/api/admin/*"]
    MW -->|"/api/webhooks/*"| Hooks["app/api/webhooks/* (timingSafeEqual)"]
    MW -->|"/preview, /draft, /test, /temp"| Block["404 Not Found"]

    Pub --> Actions["Server Actions (app/actions/*)"]
    Admin --> Actions
    Team --> Actions

    Actions --> Auth["lib/admin-auth.ts & lib/demo-mode.ts"]
    Auth --> Prisma["Prisma Client (lib/generated/prisma-client)"]
    AdminAPI --> Prisma
    Hooks --> Prisma
    Prisma --> DB[("PostgreSQL 15+")]
    Actions --> Storage["Local public/uploads/ (or Optional R2)"]
```

---

## 2. Database Relationship Diagram (ER)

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

---

## 3. B2B Demand-Supply Matching Workflow

```mermaid
flowchart LR
    Intake["7-Step Form (/forms/sales) [Implemented]"] --> DB["SalesFormSubmission (NEW) [Implemented]"]
    DB --> Review["Admin / Team Review (/admin/sales-forms, /team/sales-match) [Implemented]"]
    Review --> Search["Manual Keyword Search (searchInternalMatches) [Implemented]"]
    Review -.->|"Not yet built"| AutoMatch["Automated Bidirectional Matching & Scoring [Planned]"]
    Search --> Status["Status Updates & Activity Timeline [Implemented]"]
    Status --> Proposal["sendMatchProposal Logs Activity [Mock / Workflow Log]"]
    Status --> Email["sendSalesEmail (SMTP / SENT DEMO) [Demo-Simulated]"]
```

---

## 4. Frontend-to-Backend Request Flow

```mermaid
sequenceDiagram
    participant U as User Browser
    participant M as middleware.ts
    participant P as App Router Page / Action
    participant A as lib/admin-auth.ts
    participant D as PostgreSQL (Prisma)

    U->>M: Request (/admin/sales-forms or Action)
    M->>M: Verify JWT cookie or CF Access flag
    alt Unauthenticated
        M-->>U: 307 Redirect to /admin/login (or 401 API)
    else Authorized
        M->>P: Forward request + x-pathname
        P->>A: requireAdmin() / requireAdminOrTeam()
        A->>D: Verify active DB user & permissions (for Team)
        D-->>A: Actor session
        P->>D: Scoped Prisma query / mutation
        D-->>P: Result
        P-->>U: Rendered UI / Action response
    end
```

---

## 5. Authentication & RBAC Flow

```mermaid
flowchart TD
    Req["Incoming Request"] --> Route{"Target Area?"}
    Route -->|"/admin/login"| EnvCheck{"NODE_ENV === production?"}
    EnvCheck -->|Yes| Reject["Refuse local password login"]
    EnvCheck -->|No + DEMO_MODE=true| BcryptAdmin["Verify bcrypt User.passwordHash -> ADMIN_SESSION"]

    Route -->|"/admin/*"| AdminAuth{"ADMIN_SESSION or TRUST_CLOUDFLARE_ACCESS?"}
    AdminAuth -->|No| RedirAdmin["Redirect /admin/login (or /team if TEAM_SESSION)"]
    AdminAuth -->|ADMIN| StdAdmin["Allow Sales, Leads, CMS, Blog, Media"]
    AdminAuth -->|SUPER_ADMIN| MasterAdmin["Allow All + Config, Team Access, Backups, Logs"]

    Route -->|"/team/*"| TeamAuth{"Valid TEAM_SESSION?"}
    TeamAuth -->|No| RedirTeam["Redirect /team/login"]
    TeamAuth -->|Yes| PermCheck["Check DB TeamPermission moduleKey"]
    PermCheck -->|Allowed| TeamMod["Allow Permitted Module"]
    PermCheck -->|Denied| Deny403["403 Forbidden"]
```

---

## 6. External Integrations Overview

```mermaid
flowchart LR
    App["ShivAstra App"] --> DemoGate{"DEMO_MODE === true?"}
    DemoGate -->|Yes| Sim["Blocked / Simulated Locally"]
    DemoGate -->|No + Keys Configured| Ext["Optional External Services"]

    Sim --> SimList["SMTP: SENT (DEMO) · AI: Mock Text · Voice: 503 · Payments: demo orders · Webhooks/Git/Backup: Disabled"]
    Ext --> SMTP["Nodemailer SMTP [Implemented]"]
    Ext --> R2["Cloudflare R2 Storage [Implemented]"]
    Ext --> AI["OpenAI / Gemini / OpenRouter / Ollama [Optional]"]
    Ext --> Voice["ElevenLabs TTS/STT [Optional, Rate-Limited]"]
    Ext --> N8N["n8n Webhooks [Secret-Verified]"]
    Ext --> Pay["Razorpay HMAC [Implemented] · Cashfree/Stripe/PhonePe [Partial/Stubbed]"]
    Ext --> Turnstile["Cloudflare Turnstile [Implemented, Fail-Closed]"]
    Ext --> Reviews["Google Reviews API Route [Mock Data]"]
```
