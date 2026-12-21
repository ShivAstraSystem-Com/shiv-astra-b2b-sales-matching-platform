-- CreateTable
CREATE TABLE "team_users" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastLoginAt" TIMESTAMP(3),

    CONSTRAINT "team_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "team_permissions" (
    "id" TEXT NOT NULL,
    "teamUserId" TEXT NOT NULL,
    "moduleKey" TEXT NOT NULL,
    "allowedActions" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "team_permissions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "team_audit_logs" (
    "id" TEXT NOT NULL,
    "teamUserId" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "moduleKey" TEXT,
    "entityId" TEXT,
    "beforeAfter" JSONB,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "team_audit_logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "team_users_username_key" ON "team_users"("username");

-- CreateIndex
CREATE UNIQUE INDEX "team_permissions_teamUserId_moduleKey_key" ON "team_permissions"("teamUserId", "moduleKey");

-- AddForeignKey
ALTER TABLE "team_permissions" ADD CONSTRAINT "team_permissions_teamUserId_fkey" FOREIGN KEY ("teamUserId") REFERENCES "team_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "team_audit_logs" ADD CONSTRAINT "team_audit_logs_teamUserId_fkey" FOREIGN KEY ("teamUserId") REFERENCES "team_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
