/*
  Warnings:

  - Added the required column `updatedAt` to the `AgentSettings` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `PaymentSettings` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "AgentSettings" ADD COLUMN     "activeAgent" TEXT NOT NULL DEFAULT 'NONE',
ADD COLUMN     "elevenLabsAgentId" TEXT,
ADD COLUMN     "elevenLabsAllowText" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "elevenLabsApiKey" TEXT,
ADD COLUMN     "elevenLabsAutoOpen" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "elevenLabsScript" TEXT,
ADD COLUMN     "elevenLabsStartVoice" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "n8nAgents" JSONB,
ADD COLUMN     "n8nApiToken" TEXT,
ADD COLUMN     "n8nBubbleLabel" TEXT NOT NULL DEFAULT 'Chat with ShivAstra',
ADD COLUMN     "n8nBubblePosition" TEXT NOT NULL DEFAULT 'bottom-right',
ADD COLUMN     "n8nGlobalBubble" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "n8nPageCtas" JSONB,
ADD COLUMN     "n8nShuffle" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "n8nWebhookUrl" TEXT,
ADD COLUMN     "standalonePageEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ALTER COLUMN "id" SET DEFAULT 'agent_settings';

-- AlterTable
ALTER TABLE "AnalyticsSettings" ADD COLUMN     "consentBannerText" TEXT,
ADD COLUMN     "consentEnabled" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "customBodyScripts" TEXT,
ADD COLUMN     "customHeadScripts" TEXT,
ADD COLUMN     "fbPixelEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "fbPixelId" TEXT,
ADD COLUMN     "privacyPolicyUrl" TEXT;

-- AlterTable
ALTER TABLE "GlobalSettings" ADD COLUMN     "businessName" TEXT,
ADD COLUMN     "businessType" TEXT,
ADD COLUMN     "geoLat" DOUBLE PRECISION,
ADD COLUMN     "geoLng" DOUBLE PRECISION,
ADD COLUMN     "mapEmbedUrl" TEXT,
ADD COLUMN     "openingHours" JSONB,
ADD COLUMN     "priceRange" TEXT;

-- AlterTable
ALTER TABLE "Page" ADD COLUMN     "keywords" TEXT,
ADD COLUMN     "metaDescription" TEXT,
ADD COLUMN     "metaTitle" TEXT,
ADD COLUMN     "ogImage" TEXT,
ADD COLUMN     "showPaymentSection" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "structuredData" JSONB;

-- AlterTable
ALTER TABLE "PaymentSettings" ADD COLUMN     "active" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "redirectUrl" TEXT,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- CreateTable
CREATE TABLE "SeoSettings" (
    "id" TEXT NOT NULL DEFAULT 'seo',
    "googleSiteVerification" TEXT,
    "bingSiteVerification" TEXT,
    "defaultMetaTitle" TEXT,
    "defaultMetaDescription" TEXT,
    "siteTitleTemplate" TEXT,
    "separator" TEXT NOT NULL DEFAULT '|',
    "robotsTxt" TEXT,
    "sitemapEnabled" BOOLEAN NOT NULL DEFAULT true,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SeoSettings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PaymentMethod" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "shortLabel" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "qrData" TEXT,
    "qrStyle" TEXT NOT NULL DEFAULT 'style1',
    "themeColor" TEXT DEFAULT '#000000',
    "instructions" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PaymentMethod_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GlobalSoundSettings" (
    "id" TEXT NOT NULL DEFAULT 'global_sound',
    "enabled" BOOLEAN NOT NULL DEFAULT false,
    "iconPosition" TEXT NOT NULL DEFAULT 'bottom-right',
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GlobalSoundSettings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PageSound" (
    "id" TEXT NOT NULL,
    "pagePath" TEXT NOT NULL,
    "pageName" TEXT,
    "isEnabled" BOOLEAN NOT NULL DEFAULT true,
    "audioUrl" TEXT,
    "volume" INTEGER NOT NULL DEFAULT 50,
    "isLoop" BOOLEAN NOT NULL DEFAULT true,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PageSound_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PageSound_pagePath_key" ON "PageSound"("pagePath");
