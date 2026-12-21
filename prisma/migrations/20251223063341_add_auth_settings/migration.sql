-- AlterTable
ALTER TABLE "GlobalSettings" ADD COLUMN     "address" TEXT,
ADD COLUMN     "siteIconUrl" TEXT;

-- CreateTable
CREATE TABLE "AuthSettings" (
    "id" TEXT NOT NULL DEFAULT 'auth',
    "supabaseUrl" TEXT,
    "supabaseAnonKey" TEXT,
    "magicLinkEnabled" BOOLEAN NOT NULL DEFAULT false,
    "magicLinkRedirectUrl" TEXT,
    "loginHeading" TEXT DEFAULT 'Login to ShivAstra System',
    "loginSubheading" TEXT DEFAULT 'Enter your email to get a secure login link',
    "loginButtonText" TEXT DEFAULT 'Send magic link',
    "sessionDurationDays" INTEGER NOT NULL DEFAULT 30,
    "allowedDomains" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AuthSettings_pkey" PRIMARY KEY ("id")
);
