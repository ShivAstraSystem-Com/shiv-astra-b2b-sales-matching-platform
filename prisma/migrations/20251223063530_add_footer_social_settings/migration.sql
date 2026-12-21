/*
  Warnings:

  - You are about to drop the column `links` on the `FooterSettings` table. All the data in the column will be lost.
  - You are about to drop the column `text` on the `FooterSettings` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "FooterSettings" DROP COLUMN "links",
DROP COLUMN "text",
ADD COLUMN     "bigText" TEXT,
ADD COLUMN     "bigTextFont" TEXT,
ADD COLUMN     "companyColor1" TEXT DEFAULT '#ffffff',
ADD COLUMN     "companyColor2" TEXT DEFAULT '#ffffff',
ADD COLUMN     "companyColor3" TEXT DEFAULT '#ffffff',
ADD COLUMN     "companyNamePart1" TEXT,
ADD COLUMN     "companyNamePart2" TEXT,
ADD COLUMN     "companyNamePart3" TEXT,
ADD COLUMN     "contactAddress" TEXT,
ADD COLUMN     "contactEmail" TEXT,
ADD COLUMN     "contactPhone" TEXT,
ADD COLUMN     "copyrightAlign" TEXT DEFAULT 'center',
ADD COLUMN     "copyrightText" TEXT,
ADD COLUMN     "description" TEXT,
ADD COLUMN     "descriptionAlign" TEXT DEFAULT 'left',
ADD COLUMN     "logoUrl" TEXT;

-- AlterTable
ALTER TABLE "GlobalSettings" ADD COLUMN     "socialLinks" JSONB;
