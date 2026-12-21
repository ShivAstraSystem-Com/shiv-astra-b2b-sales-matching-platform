#!/bin/sh
set -e

if [ "$NODE_ENV" = "production" ]; then
  echo "ERROR: Refusing to start demo environment with NODE_ENV=production."
  exit 1
fi

if [ "$DEMO_MODE" != "true" ]; then
  echo "ERROR: DEMO_MODE must be set to 'true' for demo startup."
  exit 1
fi

echo "[demo-start] Applying Prisma migrations to isolated demo database..."
npx prisma migrate deploy --schema=prisma/schema.prisma

echo "[demo-start] Seeding synthetic demo dataset (idempotent)..."
tsx prisma/seed-demo.ts

echo "[demo-start] Starting Next.js local demo server on http://localhost:3000 ..."
exec npx next dev -H 0.0.0.0 -p 3000
