/*
  Warnings:

  - You are about to drop the column `n8nAgents` on the `AgentSettings` table. All the data in the column will be lost.
  - You are about to drop the column `active` on the `PaymentSettings` table. All the data in the column will be lost.
  - You are about to drop the column `redirectUrl` on the `PaymentSettings` table. All the data in the column will be lost.
  - You are about to drop the `PaymentMethod` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[type]` on the table `SectionTemplate` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "AgentSettings" DROP COLUMN "n8nAgents",
ADD COLUMN     "chatLogRetention" TEXT DEFAULT '30_days',
ADD COLUMN     "geminiApiKey" TEXT,
ADD COLUMN     "geminiModel" TEXT DEFAULT 'gemini-2.0-flash',
ADD COLUMN     "generalAssistantProvider" TEXT NOT NULL DEFAULT 'n8n',
ADD COLUMN     "n8nSupportWebhookEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "ollamaBaseUrl" TEXT DEFAULT 'http://localhost:11434',
ADD COLUMN     "ollamaModel" TEXT DEFAULT 'llama3',
ADD COLUMN     "openAiApiKey" TEXT,
ADD COLUMN     "openAiEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "openAiMaxTokens" INTEGER DEFAULT 500,
ADD COLUMN     "openAiModel" TEXT DEFAULT 'gpt-4o-mini',
ADD COLUMN     "openAiSystemPrompt" TEXT,
ADD COLUMN     "openAiTemperature" DOUBLE PRECISION NOT NULL DEFAULT 0.7,
ADD COLUMN     "openRouterApiKey" TEXT,
ADD COLUMN     "openRouterModel" TEXT DEFAULT 'deepseek/deepseek-r1:free',
ADD COLUMN     "widgetAgentRotationEnabled" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "widgetDefaultMode" TEXT NOT NULL DEFAULT 'guide',
ADD COLUMN     "widgetDefaultOutput" TEXT NOT NULL DEFAULT 'chat',
ADD COLUMN     "widgetEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "widgetWelcomeMessage" TEXT;

-- AlterTable
ALTER TABLE "AnalyticsSettings" ADD COLUMN     "ga4PropertyId" TEXT;

-- AlterTable
ALTER TABLE "FooterSettings" ADD COLUMN     "bottomSocialLinks" JSONB,
ADD COLUMN     "footerBgGradientEndDark" TEXT DEFAULT '#0f172a',
ADD COLUMN     "footerBgGradientEndLight" TEXT DEFAULT '#ffffff',
ADD COLUMN     "footerBgGradientStartDark" TEXT DEFAULT '#0f172a',
ADD COLUMN     "footerBgGradientStartLight" TEXT DEFAULT '#ffffff',
ADD COLUMN     "footerBgGradientVariant" TEXT DEFAULT 'variant1',
ADD COLUMN     "footerBgType" TEXT DEFAULT 'solid';

-- AlterTable
ALTER TABLE "HeaderSettings" ADD COLUMN     "headerBgGradientEndDark" TEXT DEFAULT '#0f172a',
ADD COLUMN     "headerBgGradientEndLight" TEXT DEFAULT '#ffffff',
ADD COLUMN     "headerBgGradientStartDark" TEXT DEFAULT '#0f172a',
ADD COLUMN     "headerBgGradientStartLight" TEXT DEFAULT '#ffffff',
ADD COLUMN     "headerBgGradientVariant" TEXT DEFAULT 'variant1',
ADD COLUMN     "headerBgType" TEXT DEFAULT 'solid';

-- AlterTable
ALTER TABLE "Page" ADD COLUMN     "ogDescription" TEXT,
ADD COLUMN     "ogTitle" TEXT,
ADD COLUMN     "themeOverride" JSONB,
ADD COLUMN     "twitterCard" TEXT DEFAULT 'summary_large_image',
ADD COLUMN     "twitterImage" TEXT;

-- AlterTable
ALTER TABLE "PaymentSettings" DROP COLUMN "active",
DROP COLUMN "redirectUrl",
ADD COLUMN     "activeGateway" TEXT NOT NULL DEFAULT 'NONE',
ADD COLUMN     "bankAccountName" TEXT,
ADD COLUMN     "bankAccountNo" TEXT,
ADD COLUMN     "bankAccountType" TEXT,
ADD COLUMN     "bankBankName" TEXT,
ADD COLUMN     "bankBranch" TEXT,
ADD COLUMN     "bankDetailsText" TEXT,
ADD COLUMN     "bankEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "bankIFSC" TEXT,
ADD COLUMN     "bankQrValue" TEXT,
ADD COLUMN     "cashfreeAppId" TEXT,
ADD COLUMN     "cashfreeEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "cashfreeSecret" TEXT,
ADD COLUMN     "defaultCurrency" TEXT NOT NULL DEFAULT 'INR',
ADD COLUMN     "manualGatewayEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "manualGatewayLabel" TEXT,
ADD COLUMN     "manualGatewayQrValue" TEXT,
ADD COLUMN     "manualGatewayUrl" TEXT,
ADD COLUMN     "phonepeEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "phonepeMerchantId" TEXT,
ADD COLUMN     "phonepeSaltIndex" TEXT,
ADD COLUMN     "phonepeSaltKey" TEXT,
ADD COLUMN     "razorpayEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "razorpayKey" TEXT,
ADD COLUMN     "razorpaySecret" TEXT,
ADD COLUMN     "stripeEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "stripePublishableKey" TEXT,
ADD COLUMN     "stripeSecretKey" TEXT,
ADD COLUMN     "upiDeepLink" TEXT,
ADD COLUMN     "upiEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "upiLabel" TEXT DEFAULT 'Scan & Pay via UPI',
ADD COLUMN     "upiQrValue" TEXT;

-- AlterTable
ALTER TABLE "Section" ADD COLUMN     "isHidden" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "SeoSettings" ADD COLUMN     "defaultOgImage" TEXT;

-- DropTable
DROP TABLE "PaymentMethod";

-- CreateTable
CREATE TABLE "PageVersion" (
    "id" TEXT NOT NULL,
    "pageId" TEXT NOT NULL,
    "snapshot" JSONB NOT NULL,
    "note" TEXT,
    "editor" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PageVersion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ai_settings" (
    "id" TEXT NOT NULL DEFAULT 'default',
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "generalProvider" TEXT NOT NULL DEFAULT 'openai',
    "model" TEXT NOT NULL DEFAULT 'gpt-4o-mini',
    "systemPrompt" TEXT NOT NULL DEFAULT 'You are ShivAstra''s MSME automation assistant...',
    "temperature" DOUBLE PRECISION NOT NULL DEFAULT 1.0,
    "maxTokens" INTEGER DEFAULT 1000,
    "openaiApiKey" TEXT,
    "openaiBaseUrl" TEXT DEFAULT 'https://api.openai.com/v1',
    "geminiApiKey" TEXT,
    "geminiBaseUrl" TEXT DEFAULT 'https://generativelanguage.googleapis.com/v1beta',
    "geminiModel" TEXT DEFAULT 'gemini-2.0-flash',
    "openrouterApiKey" TEXT,
    "openrouterBaseUrl" TEXT DEFAULT 'https://openrouter.ai/api/v1',
    "openrouterModel" TEXT DEFAULT 'meta-llama/llama-3-8b-instruct',
    "ollamaBaseUrl" TEXT DEFAULT 'http://ollama:11434',
    "ollamaModel" TEXT DEFAULT 'llama3:8b',
    "n8nWebhookUrl" TEXT,
    "n8nAuthToken" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ai_settings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ChatAgent" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "avatarUrl" TEXT,
    "welcomeMessage" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ChatAgent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PaymentOrder" (
    "id" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'INR',
    "description" TEXT,
    "customerName" TEXT,
    "customerEmail" TEXT,
    "customerPhone" TEXT,
    "gatewayType" TEXT NOT NULL,
    "gatewayRefId" TEXT,
    "checkoutUrl" TEXT,
    "status" TEXT NOT NULL DEFAULT 'created',
    "events" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PaymentOrder_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Lead" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "name" TEXT,
    "email" TEXT,
    "phone" TEXT,
    "serviceInterest" TEXT,
    "budgetMin" DOUBLE PRECISION,
    "budgetMax" DOUBLE PRECISION,
    "timeline" TEXT,
    "description" TEXT,
    "source" TEXT NOT NULL DEFAULT 'contact_form',
    "qualificationScore" INTEGER NOT NULL DEFAULT 0,
    "isQualified" BOOLEAN NOT NULL DEFAULT false,
    "isImportant" BOOLEAN NOT NULL DEFAULT false,
    "isRead" BOOLEAN NOT NULL DEFAULT false,
    "status" TEXT NOT NULL DEFAULT 'new',

    CONSTRAINT "Lead_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VoiceSession" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "elevenLabsSessionId" TEXT,
    "status" TEXT,
    "transcript" TEXT,
    "duration" INTEGER,
    "extractedName" TEXT,
    "extractedEmail" TEXT,
    "extractedPhone" TEXT,
    "extractedIntent" TEXT,
    "leadId" TEXT,

    CONSTRAINT "VoiceSession_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ChatConversation" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "platform" TEXT,
    "transcript" JSONB,
    "summary" TEXT,
    "extractedBudget" TEXT,
    "extractedTimeline" TEXT,
    "leadId" TEXT,
    "language" TEXT,
    "mode" TEXT,
    "sessionId" TEXT NOT NULL,

    CONSTRAINT "ChatConversation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ContactSubmission" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "formData" JSONB,
    "leadId" TEXT,

    CONSTRAINT "ContactSubmission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MediaAsset" (
    "id" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "filename" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "size" INTEGER NOT NULL,
    "meta" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "altText" TEXT,
    "title" TEXT,

    CONSTRAINT "MediaAsset_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FormSettings" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "spamEnabled" BOOLEAN NOT NULL DEFAULT false,
    "autoReply" BOOLEAN NOT NULL DEFAULT false,
    "replySubject" TEXT,
    "replyBody" TEXT,
    "replyBodyHtml" TEXT,
    "replyMode" TEXT DEFAULT 'TEXT',
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FormSettings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "IntegrationSettings" (
    "id" TEXT NOT NULL DEFAULT 'integrations',
    "smtpHost" TEXT,
    "smtpPort" INTEGER,
    "smtpUser" TEXT,
    "smtpPassword" TEXT,
    "smtpSecure" BOOLEAN NOT NULL DEFAULT true,
    "fromName" TEXT,
    "fromEmail" TEXT,
    "waDefaultNumber" TEXT DEFAULT '+91 0000000000',
    "waMessageTemplate" TEXT,
    "waOpenInNewTab" BOOLEAN NOT NULL DEFAULT true,
    "waUrlFormat" TEXT DEFAULT 'wa.me',
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "n8nBaseWebhookUrl" TEXT,
    "n8nEnabled" BOOLEAN NOT NULL DEFAULT false,
    "n8nRecipients" TEXT,
    "n8nSecretToken" TEXT,
    "sendLeadsToN8n" BOOLEAN NOT NULL DEFAULT false,
    "sendSalesToN8n" BOOLEAN NOT NULL DEFAULT false,
    "sendPaymentsToN8n" BOOLEAN NOT NULL DEFAULT false,
    "sendSystemAlertsToN8n" BOOLEAN NOT NULL DEFAULT false,
    "weeklyAnalyticsReportEnabled" BOOLEAN NOT NULL DEFAULT false,
    "turnstileEnabled" BOOLEAN NOT NULL DEFAULT false,
    "turnstileSiteKey" TEXT,
    "turnstileSecretKey" TEXT,

    CONSTRAINT "IntegrationSettings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NotificationSettings" (
    "id" TEXT NOT NULL DEFAULT 'notifications',
    "emailEnabled" BOOLEAN NOT NULL DEFAULT false,
    "emailRecipients" TEXT,
    "whatsappEnabled" BOOLEAN NOT NULL DEFAULT false,
    "whatsappNumber" TEXT,
    "eventsConfig" JSONB,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "NotificationSettings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NotificationLog" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "event" TEXT NOT NULL,
    "channel" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "recipient" TEXT NOT NULL,
    "message" TEXT,
    "payload" JSONB,

    CONSTRAINT "NotificationLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SystemLog" (
    "id" TEXT NOT NULL,
    "level" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "details" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SystemLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WhatsAppMessageOverride" (
    "id" TEXT NOT NULL,
    "messageKey" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WhatsAppMessageOverride_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WhatsAppButtonRegistry" (
    "id" TEXT NOT NULL,
    "messageKey" TEXT NOT NULL,
    "pageSlug" TEXT,
    "sectionId" TEXT,
    "label" TEXT,
    "defaultMessage" TEXT,
    "lastSeenAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "WhatsAppButtonRegistry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SearchIndex" (
    "id" TEXT NOT NULL,
    "pageId" TEXT NOT NULL,
    "sectionId" TEXT,
    "content" TEXT NOT NULL,
    "tokens" TEXT,
    "embedding" TEXT,
    "url" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SearchIndex_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ElevenLabsSettings" (
    "id" TEXT NOT NULL DEFAULT 'default',
    "enabled" BOOLEAN NOT NULL DEFAULT false,
    "apiKey" TEXT,
    "defaultVoiceId" TEXT,
    "defaultAgentId" TEXT,
    "enableTTS" BOOLEAN NOT NULL DEFAULT true,
    "enableSTT" BOOLEAN NOT NULL DEFAULT true,
    "ttsOutputFormat" TEXT NOT NULL DEFAULT 'mp3_44100_128',
    "sttModel" TEXT NOT NULL DEFAULT 'scribe_v2',
    "useConvAIWebsocket" BOOLEAN NOT NULL DEFAULT false,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ElevenLabsSettings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "role" TEXT NOT NULL DEFAULT 'ADMIN',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SalesFormSubmission" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'NEW',
    "applicantName" TEXT NOT NULL,
    "businessName" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "whatsapp" TEXT NOT NULL,
    "email" TEXT,
    "formDataJson" JSONB NOT NULL,
    "verificationNotes" TEXT,
    "verificationChecklist" JSONB,
    "matchDataJson" JSONB,
    "auditLogJson" JSONB,
    "assignedToUserId" TEXT,

    CONSTRAINT "SalesFormSubmission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SalesFormEmailTemplate" (
    "id" TEXT NOT NULL,
    "templateKey" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "bodyText" TEXT NOT NULL,
    "bodyHtml" TEXT,
    "mode" TEXT NOT NULL DEFAULT 'TEXT',
    "format" TEXT NOT NULL DEFAULT 'TEXT',
    "text_body" TEXT,
    "html_body" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SalesFormEmailTemplate_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SalesFormEmailLog" (
    "id" TEXT NOT NULL,
    "submissionId" TEXT NOT NULL,
    "templateKey" TEXT NOT NULL,
    "sentTo" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "error" TEXT,
    "sentAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "metadataJson" JSONB,

    CONSTRAINT "SalesFormEmailLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SalesFormWebhookLog" (
    "id" TEXT NOT NULL,
    "submissionId" TEXT NOT NULL,
    "eventType" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "responseCode" INTEGER,
    "responseBodySnippet" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SalesFormWebhookLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "VoiceSession_elevenLabsSessionId_key" ON "VoiceSession"("elevenLabsSessionId");

-- CreateIndex
CREATE UNIQUE INDEX "ChatConversation_sessionId_key" ON "ChatConversation"("sessionId");

-- CreateIndex
CREATE UNIQUE INDEX "MediaAsset_url_key" ON "MediaAsset"("url");

-- CreateIndex
CREATE UNIQUE INDEX "WhatsAppMessageOverride_messageKey_key" ON "WhatsAppMessageOverride"("messageKey");

-- CreateIndex
CREATE UNIQUE INDEX "WhatsAppButtonRegistry_messageKey_key" ON "WhatsAppButtonRegistry"("messageKey");

-- CreateIndex
CREATE INDEX "SearchIndex_pageId_idx" ON "SearchIndex"("pageId");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "SalesFormEmailTemplate_templateKey_key" ON "SalesFormEmailTemplate"("templateKey");

-- CreateIndex
CREATE INDEX "SalesFormEmailLog_submissionId_idx" ON "SalesFormEmailLog"("submissionId");

-- CreateIndex
CREATE INDEX "SalesFormWebhookLog_submissionId_idx" ON "SalesFormWebhookLog"("submissionId");

-- CreateIndex
CREATE INDEX "SalesFormWebhookLog_createdAt_idx" ON "SalesFormWebhookLog"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "SectionTemplate_type_key" ON "SectionTemplate"("type");

-- AddForeignKey
ALTER TABLE "PageVersion" ADD CONSTRAINT "PageVersion_pageId_fkey" FOREIGN KEY ("pageId") REFERENCES "Page"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VoiceSession" ADD CONSTRAINT "VoiceSession_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "Lead"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ChatConversation" ADD CONSTRAINT "ChatConversation_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "Lead"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ContactSubmission" ADD CONSTRAINT "ContactSubmission_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "Lead"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SearchIndex" ADD CONSTRAINT "SearchIndex_pageId_fkey" FOREIGN KEY ("pageId") REFERENCES "Page"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SalesFormSubmission" ADD CONSTRAINT "SalesFormSubmission_assignedToUserId_fkey" FOREIGN KEY ("assignedToUserId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
