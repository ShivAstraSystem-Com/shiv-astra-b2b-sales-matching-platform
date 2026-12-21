-- AlterTable
ALTER TABLE "HeaderSettings" ADD COLUMN     "companyColor1Dark" TEXT DEFAULT '#ffffff',
ADD COLUMN     "companyColor1Light" TEXT DEFAULT '#000000',
ADD COLUMN     "companyColor2Dark" TEXT DEFAULT '#ffffff',
ADD COLUMN     "companyColor2Light" TEXT DEFAULT '#000000',
ADD COLUMN     "companyColor3Dark" TEXT DEFAULT '#ffffff',
ADD COLUMN     "companyColor3Light" TEXT DEFAULT '#000000',
ADD COLUMN     "companyNamePart1" TEXT,
ADD COLUMN     "companyNamePart2" TEXT,
ADD COLUMN     "companyNamePart3" TEXT,
ADD COLUMN     "ctaLinkType" TEXT,
ADD COLUMN     "ctaLinkValue" TEXT,
ADD COLUMN     "ctaText" TEXT,
ADD COLUMN     "logoDark" TEXT,
ADD COLUMN     "logoLight" TEXT,
ADD COLUMN     "menuAlignment" TEXT DEFAULT 'right';

-- AlterTable
ALTER TABLE "Page" ADD COLUMN     "menuOrder" INTEGER NOT NULL DEFAULT 0;
