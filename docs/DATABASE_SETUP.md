# Database Setup

- **Engine:** PostgreSQL 15+
- **ORM:** Prisma `5.22.0` (`lib/generated/prisma-client`)
- **Migrations:** 13 SQL migrations under `prisma/migrations/`

## Commands
```bash
npx prisma generate         # Generate client into lib/generated/prisma-client
npx prisma migrate deploy   # Apply committed migrations (non-destructive)
npm run demo:seed           # Guarded idempotent synthetic demo seed
npm run demo:reset          # Reset local demo DB + re-seed (local only!)
```

## Safety Checks in `prisma/seed-demo.ts`
1. Rejects execution if `NODE_ENV === 'production'`.
2. Requires `DEMO_MODE === 'true'`.
3. Allows only local hostnames (`localhost`, `127.0.0.1`, `::1`, `demo-db`, `demo-postgres`, `postgres`, `shivastra-demo-db`).
4. Requires database name to contain `demo` or `test`.
