-- AlterTable
ALTER TABLE "BlogPost" ADD COLUMN     "avgReadTime" INTEGER,
ADD COLUMN     "editorName" TEXT,
ADD COLUMN     "editorialStatus" TEXT NOT NULL DEFAULT 'draft',
ADD COLUMN     "internalNotes" TEXT,
ADD COLUMN     "lastReviewedAt" TIMESTAMP(3),
ADD COLUMN     "primaryService" TEXT,
ADD COLUMN     "relatedBlogSlugs" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "relatedServiceSlugs" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "showCta" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "topicId" TEXT,
ADD COLUMN     "viewCount" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "FooterSettings" ADD COLUMN     "column1Heading" TEXT,
ADD COLUMN     "column1Heading2" TEXT,
ADD COLUMN     "column1Pages" JSONB,
ADD COLUMN     "column1Pages2" JSONB,
ADD COLUMN     "column2Heading2" TEXT,
ADD COLUMN     "column2Pages2" JSONB,
ADD COLUMN     "column3Heading2" TEXT,
ADD COLUMN     "column3Pages2" JSONB,
ADD COLUMN     "column4Heading" TEXT DEFAULT 'Resources',
ADD COLUMN     "column4Heading2" TEXT,
ADD COLUMN     "column4Pages" JSONB,
ADD COLUMN     "column4Pages2" JSONB,
ADD COLUMN     "logoDark" TEXT,
ADD COLUMN     "logoLight" TEXT;

-- AlterTable
ALTER TABLE "IntegrationSettings" ADD COLUMN     "n8nMode" TEXT NOT NULL DEFAULT 'PRODUCTION',
ADD COLUMN     "n8nTestWebhookUrl" TEXT,
ADD COLUMN     "n8nWebhookAlertUrl" TEXT,
ADD COLUMN     "n8nWebhookAnalyticsUrl" TEXT,
ADD COLUMN     "n8nWebhookFormUrl" TEXT,
ADD COLUMN     "n8nWebhookLeadUrl" TEXT,
ADD COLUMN     "n8nWebhookPaymentUrl" TEXT,
ADD COLUMN     "n8nWebhookReportUrl" TEXT,
ADD COLUMN     "telegramBotToken" TEXT,
ADD COLUMN     "telegramChatId" TEXT,
ADD COLUMN     "telegramEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "waGlobalEnabled" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "whatsappBusinessAccountId" TEXT,
ADD COLUMN     "whatsappCloudApiAccessToken" TEXT,
ADD COLUMN     "whatsappPhoneNumberId" TEXT;

-- AlterTable
ALTER TABLE "NotificationLog" ADD COLUMN     "actorRole" TEXT,
ADD COLUMN     "actorUserId" TEXT;

-- AlterTable
ALTER TABLE "SalesFormEmailLog" ADD COLUMN     "actorRole" TEXT,
ADD COLUMN     "actorUserId" TEXT,
ADD COLUMN     "relatedSalesMatchId" TEXT;

-- AlterTable
ALTER TABLE "SalesFormSubmission" ADD COLUMN     "assignedToTeamUserId" TEXT,
ADD COLUMN     "bestTime" TEXT,
ADD COLUMN     "contentBlocker" TEXT,
ADD COLUMN     "contentDeliveryInterest" TEXT,
ADD COLUMN     "contentStatus" TEXT,
ADD COLUMN     "flags" JSONB,
ADD COLUMN     "nextActionAt" TIMESTAMP(3),
ADD COLUMN     "priority" TEXT DEFAULT 'NORMAL',
ADD COLUMN     "serviceArea" TEXT,
ADD COLUMN     "teamDetails" TEXT,
ADD COLUMN     "verificationScore" INTEGER DEFAULT 0;

-- AlterTable
ALTER TABLE "SalesFormWebhookLog" ADD COLUMN     "actorUserId" TEXT,
ADD COLUMN     "error" TEXT,
ADD COLUMN     "module" TEXT DEFAULT 'sales_match';

-- AlterTable
ALTER TABLE "SectionTemplate" ADD COLUMN     "preview_image_url" TEXT;

-- AlterTable
ALTER TABLE "WhatsAppButtonRegistry" ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "jsonPath" TEXT,
ADD COLUMN     "message" TEXT,
ADD COLUMN     "phone" TEXT,
ADD COLUMN     "source" TEXT NOT NULL DEFAULT 'auto';

-- CreateTable
CREATE TABLE "SalesMatchActivity" (
    "id" TEXT NOT NULL,
    "salesMatchId" TEXT NOT NULL,
    "actorUserId" TEXT,
    "actorRole" TEXT,
    "type" TEXT NOT NULL,
    "message" TEXT,
    "metaJson" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SalesMatchActivity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WebhookLog" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "module" TEXT NOT NULL,
    "event" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "method" TEXT NOT NULL DEFAULT 'POST',
    "status" TEXT NOT NULL,
    "statusCode" INTEGER,
    "requestBody" TEXT,
    "responseBody" TEXT,
    "error" TEXT,
    "traceId" TEXT,

    CONSTRAINT "WebhookLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Blog" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "shortDescription" TEXT,
    "content" TEXT,
    "status" TEXT NOT NULL DEFAULT 'Draft',
    "featuredImage" TEXT,
    "coverImage" TEXT,
    "publishedAt" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "metaTitle" TEXT,
    "metaDescription" TEXT,
    "metaKeywords" TEXT,
    "canonicalUrl" TEXT,
    "indexToggle" BOOLEAN NOT NULL DEFAULT true,
    "authorId" TEXT NOT NULL,
    "relatedServices" JSONB,
    "relatedBlogs" JSONB,

    CONSTRAINT "Blog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Author" (
    "id" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "profilePhoto" TEXT,
    "shortBio" TEXT,
    "detailedBio" TEXT,
    "yearsOfExperience" INTEGER,
    "expertiseTags" TEXT[],
    "credibilityLine" TEXT,
    "socialLinks" JSONB,
    "status" TEXT NOT NULL DEFAULT 'active',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Author_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Topic" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "isPillar" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Topic_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "SalesMatchActivity_salesMatchId_idx" ON "SalesMatchActivity"("salesMatchId");

-- CreateIndex
CREATE INDEX "SalesMatchActivity_createdAt_idx" ON "SalesMatchActivity"("createdAt");

-- CreateIndex
CREATE INDEX "WebhookLog_createdAt_idx" ON "WebhookLog"("createdAt");

-- CreateIndex
CREATE INDEX "WebhookLog_status_idx" ON "WebhookLog"("status");

-- CreateIndex
CREATE UNIQUE INDEX "Blog_slug_key" ON "Blog"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Topic_slug_key" ON "Topic"("slug");

-- AddForeignKey
ALTER TABLE "SalesFormSubmission" ADD CONSTRAINT "SalesFormSubmission_assignedToTeamUserId_fkey" FOREIGN KEY ("assignedToTeamUserId") REFERENCES "team_users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SalesMatchActivity" ADD CONSTRAINT "SalesMatchActivity_salesMatchId_fkey" FOREIGN KEY ("salesMatchId") REFERENCES "SalesFormSubmission"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Blog" ADD CONSTRAINT "Blog_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "Author"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BlogPost" ADD CONSTRAINT "BlogPost_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "Topic"("id") ON DELETE SET NULL ON UPDATE CASCADE;
