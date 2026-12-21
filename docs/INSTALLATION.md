# Installation Guide

## Supported Prerequisites
- **Operating Systems:** Windows 10/11, macOS, Linux
- **Option A (Recommended — Docker):** Docker Desktop / Docker Engine + Docker Compose v2
- **Option B (Local Node.js):** Node.js `20+` (verified on `v24.12.0`), `npm`, PostgreSQL `15+`

## Option A: One-Command Docker Demo
```bash
docker compose -f docker-compose.demo.yml up --build
```
Access the running application at **http://localhost:3000**.

## Option B: Non-Docker Local Setup
```bash
# 1. Copy the safe demo environment template
cp .env.demo.example .env

# 2. Ensure a local PostgreSQL database named 'shivastra_demo' exists and matches DATABASE_URL

# 3. Install dependencies
npm ci

# 4. Generate Prisma Client
npx prisma generate

# 5. Apply migrations
npx prisma migrate deploy

# 6. Seed synthetic demo data (idempotent)
npm run demo:seed

# 7. Start the local dev server
npm run dev
```

Never point `DEMO_MODE=true` or `npm run demo:seed` at a remote or production database.
