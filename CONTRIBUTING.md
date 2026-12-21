# Contributing to ShivAstra

Thank you for your interest in improving the ShivAstra B2B Sales Matching Platform (Public Developer Edition).

## Local Setup
1. Review [docs/INSTALLATION.md](docs/INSTALLATION.md) and [docs/LOCAL_DEMO_GUIDE.md](docs/LOCAL_DEMO_GUIDE.md).
2. Copy `.env.demo.example` to `.env` for local development, or launch with `docker compose -f docker-compose.demo.yml up --build`.
3. Never connect a local development branch to a production database.

## Pull Request Guidelines
- Keep changes focused and well-scoped.
- Do **not** commit `.env` files, API keys, phone numbers, database dumps, or real customer data.
- Every new sensitive Server Action or API route must enforce server-side authentication (`requireAdmin`, `requireAdminOrTeam`, or `isAuthorizedRequest`).
- Run before opening a PR:
  - `npm test`
  - `npm run typecheck`
  - `npm run lint`
  - `npm run build`
- Update the relevant document in `docs/` when adding or changing routes, environment variables, or workflows.

## Reporting Security Issues
Do **not** open a public issue for security vulnerabilities. Follow [SECURITY.md](SECURITY.md).
