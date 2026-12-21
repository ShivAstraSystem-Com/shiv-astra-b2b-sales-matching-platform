/*
  Warnings:

  - You are about to drop the column `companyColor1` on the `FooterSettings` table. All the data in the column will be lost.
  - You are about to drop the column `companyColor2` on the `FooterSettings` table. All the data in the column will be lost.
  - You are about to drop the column `companyColor3` on the `FooterSettings` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "FooterSettings" DROP COLUMN "companyColor1",
DROP COLUMN "companyColor2",
DROP COLUMN "companyColor3",
ADD COLUMN     "addressMapUrl" TEXT,
ADD COLUMN     "bottomText" TEXT,
ADD COLUMN     "column2Heading" TEXT DEFAULT 'Explore',
ADD COLUMN     "column2Pages" JSONB,
ADD COLUMN     "column3Heading" TEXT DEFAULT 'Community',
ADD COLUMN     "column3Pages" JSONB,
ADD COLUMN     "columnConfig" JSONB,
ADD COLUMN     "communityUrl" TEXT,
ADD COLUMN     "companyColor1Dark" TEXT DEFAULT '#ffffff',
ADD COLUMN     "companyColor1Light" TEXT DEFAULT '#ffffff',
ADD COLUMN     "companyColor2Dark" TEXT DEFAULT '#ffffff',
ADD COLUMN     "companyColor2Light" TEXT DEFAULT '#ffffff',
ADD COLUMN     "companyColor3Dark" TEXT DEFAULT '#ffffff',
ADD COLUMN     "companyColor3Light" TEXT DEFAULT '#ffffff',
ADD COLUMN     "companyNameFont" TEXT DEFAULT 'inter',
ADD COLUMN     "footerBgDark" TEXT DEFAULT '#0f172a',
ADD COLUMN     "footerBgLight" TEXT DEFAULT '#ffffff',
ADD COLUMN     "newsletterHeading" TEXT,
ADD COLUMN     "socialBottomPosition" TEXT DEFAULT 'right',
ADD COLUMN     "socialLinks" JSONB,
ADD COLUMN     "socialPrimaryLocation" TEXT DEFAULT 'column1';

-- AlterTable
ALTER TABLE "GlobalSettings" ADD COLUMN     "brandFontFamily" TEXT DEFAULT 'inter',
ADD COLUMN     "googlePlaceId" TEXT,
ADD COLUMN     "googlePlacesApiKey" TEXT,
ADD COLUMN     "googleReviewsConfig" JSONB;

-- AlterTable
ALTER TABLE "HeaderSettings" ADD COLUMN     "customFontFamily" TEXT,
ADD COLUMN     "customFontUrl" TEXT,
ADD COLUMN     "headerBgDark" TEXT DEFAULT '#0f172a',
ADD COLUMN     "headerBgLight" TEXT DEFAULT '#ffffff',
ADD COLUMN     "menuStructure" JSONB;

-- AlterTable
ALTER TABLE "Page" ADD COLUMN     "parentId" TEXT,
ADD COLUMN     "showInFooter" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "showInHeader" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "type" TEXT NOT NULL DEFAULT 'normal';

-- AlterTable
ALTER TABLE "ThemeSettings" ADD COLUMN     "defaultBodyFont" TEXT DEFAULT 'Inter',
ADD COLUMN     "defaultBrandFont" TEXT DEFAULT 'Inter',
ADD COLUMN     "defaultHeadingFont" TEXT DEFAULT 'Inter';

-- CreateTable
CREATE TABLE "SectionTemplate" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "description" TEXT,
    "thumbnail" TEXT,
    "defaultProps" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SectionTemplate_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Page" ADD CONSTRAINT "Page_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "Page"("id") ON DELETE SET NULL ON UPDATE CASCADE;
