# Troubleshooting

- **`JWT_SECRET environment variable must be set and at least 32 characters long`:** Ensure `.env` exists (copied from `.env.demo.example`) and `JWT_SECRET` is ≥ 32 chars.
- **`Refusing to run demo seeding against non-local database host / database name`:** Demo seeding only permits localhost/local Docker Postgres hostnames and database names containing `demo` or `test`.
- **`DEMO_MODE is strictly forbidden when NODE_ENV is "production"`:** Unset `NODE_ENV=production` or run via `docker-compose.demo.yml` for local evaluation.
- **Prisma client not found (`lib/generated/prisma-client`):** Run `npx prisma generate`.
- **Port 3000 or 5433 already in use:** Stop conflicting local services or edit port mappings in `docker-compose.demo.yml`.
- **Demo cookies not sticking on localhost:** Ensure `NODE_ENV` is `development` (not `production`) when using plain `http://localhost:3000`.
