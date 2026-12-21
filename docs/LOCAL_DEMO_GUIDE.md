# Local Demo Guide

## Startup
```bash
docker compose -f docker-compose.demo.yml up --build
```
- **App URL:** `http://localhost:3000`
- **Isolated Demo DB:** `127.0.0.1:5433` (`shivastra_demo`)
- **Banner:** `DEMO MODE — LOCAL TEST ENVIRONMENT` appears across the top of the UI.

## Authoritative Demo Login Credentials
> **LOCAL DEMO ONLY.** Refused automatically when `NODE_ENV=production`. Passwords are bcrypt-hashed in the demo DB.

| Role | Portal URL | Email / Username | Password |
| --- | --- | --- | --- |
| **Demo Admin (`ADMIN`)** | `http://localhost:3000/admin/login` | `admin.demo@example.test` | `DemoAdmin-Local-Only-2026!` |
| **Demo Master Admin (`SUPER_ADMIN`)** | `http://localhost:3000/admin/login` | `master.demo@example.test` | `DemoMaster-Local-Only-2026!` |
| **Demo Team Member (`TEAM`)** | `http://localhost:3000/team/login` | `sales.demo` | `DemoTeam-Local-Only-2026!` |

## Suggested Walkthrough
1. **Public Homepage (`/`)** — View the synthetic B2B landing page and demo FAQ.
2. **Submit Requirement (`/forms/sales`)** — Complete the 7-step intake form with a fictional company.
3. **Demo Admin (`/admin/sales-forms`)** — Inspect **Northstar Accounting Services** ↔ **PixelPoint Office Hardware** (and the Pune/Mumbai pairs), filter by status, open Spreadsheet View, and check the activity timeline.
4. **Manual Match Search** — Open a submission or modal and search `"Hardware"` or `"Accounting"` to see `searchInternalMatches` in action.
5. **CMS & Blog (`/admin/pages`, `/admin/builder`, `/admin/blog`, `/blog`)** — Edit pages, inspect versions, and read synthetic blog posts.
6. **Master Admin (`/admin/settings`, `/admin/team-access`, `/admin/system-logs`)** — Verify that `ADMIN` gets `403 Forbidden` on master-only routes while `SUPER_ADMIN` can access them.
7. **Team Portal (`/team`)** — Log in as `sales.demo` to verify module-scoped access and confirm `/admin` is blocked.

## Reset Demo Database
```bash
# Docker
docker compose -f docker-compose.demo.yml down -v
docker compose -f docker-compose.demo.yml up --build

# Non-Docker
npm run demo:reset
```

## Safeguards Active in Demo Mode
- Real payments, outbound emails, webhooks, paid AI APIs, backup restore/delete, and git commit/push are **disabled**.
