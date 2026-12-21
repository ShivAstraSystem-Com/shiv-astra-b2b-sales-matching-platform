/*
  Warnings:

  - You are about to drop the column `darkMode` on the `ThemeSettings` table. All the data in the column will be lost.
  - You are about to drop the column `primaryColor` on the `ThemeSettings` table. All the data in the column will be lost.
  - You are about to drop the column `secondaryColor` on the `ThemeSettings` table. All the data in the column will be lost.
  - Added the required column `updatedAt` to the `AnalyticsSettings` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "AnalyticsSettings" ADD COLUMN     "gaEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "gaEvents" JSONB,
ADD COLUMN     "gaMeasurementId" TEXT,
ADD COLUMN     "gaServiceAccount" TEXT,
ADD COLUMN     "metaAccessToken" TEXT,
ADD COLUMN     "pixelEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "pixelEvents" JSONB,
ADD COLUMN     "pixelId" TEXT,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "ThemeSettings" DROP COLUMN "darkMode",
DROP COLUMN "primaryColor",
DROP COLUMN "secondaryColor",
ADD COLUMN     "darkAccent" TEXT NOT NULL DEFAULT '#60a5fa',
ADD COLUMN     "darkBackground" TEXT NOT NULL DEFAULT '#0f172a',
ADD COLUMN     "darkPrimary" TEXT NOT NULL DEFAULT '#ffffff',
ADD COLUMN     "darkSecondary" TEXT NOT NULL DEFAULT '#000000',
ADD COLUMN     "darkText" TEXT NOT NULL DEFAULT '#ffffff',
ADD COLUMN     "defaultTheme" TEXT NOT NULL DEFAULT 'light',
ADD COLUMN     "lightAccent" TEXT NOT NULL DEFAULT '#3b82f6',
ADD COLUMN     "lightBackground" TEXT NOT NULL DEFAULT '#ffffff',
ADD COLUMN     "lightPrimary" TEXT NOT NULL DEFAULT '#000000',
ADD COLUMN     "lightSecondary" TEXT NOT NULL DEFAULT '#ffffff',
ADD COLUMN     "lightText" TEXT NOT NULL DEFAULT '#000000';
