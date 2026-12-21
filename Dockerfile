# ===============================
# Stage 1: Install Dependencies
# ===============================
FROM node:20-slim AS deps

RUN apt-get update -y && apt-get install -y openssl \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json package-lock.json ./
COPY prisma ./prisma/

RUN npm ci


# ===============================
# Stage 2: Build Application
# ===============================
FROM node:20-slim AS builder

RUN apt-get update -y && apt-get install -y openssl \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Generate Prisma client
RUN ./node_modules/.bin/prisma generate --schema=prisma/schema.prisma

ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_OPTIONS="--max-old-space-size=4096"

# Inject dummy DB to satisfy Prisma Client initialization validation
ENV NEXT_PHASE="phase-production-build"
ENV DATABASE_URL="postgresql://postgres:postgres@localhost:5432/postgres"

RUN npm run build


# ===============================
# Stage 3: Production Runner
# ===============================
FROM node:20-slim AS runner

RUN apt-get update -y && \
    apt-get install -y openssl wget gnupg && \
    echo "deb http://apt.postgresql.org/pub/repos/apt bookworm-pgdg main" > /etc/apt/sources.list.d/pgdg.list && \
    wget --quiet -O - https://www.postgresql.org/media/keys/ACCC4CF8.asc | apt-key add - && \
    apt-get update -y && \
    apt-get install -y postgresql-client-17 && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN groupadd -r nodejs && useradd -r -g nodejs nextjs

# Copy standalone output
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

# 🔥 FIX PERMISSIONS (IMPORTANT)
RUN mkdir -p /app/.next \
    && chown -R nextjs:nodejs /app
USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]
