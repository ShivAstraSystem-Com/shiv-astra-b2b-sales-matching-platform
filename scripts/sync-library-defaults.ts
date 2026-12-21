
// scripts/sync-library-defaults.ts
// This script populates SectionTemplate.defaultProps using the most recent live content from the database.

import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function syncLibraryDefaults() {
    console.log("Starting Library Defaults Sync...");

    // 1. Get all templates
    const templates = await prisma.sectionTemplate.findMany();
    console.log(`Found ${templates.length} templates.`);

    for (const template of templates) {
        console.log(`Processing template: ${template.type} (${template.name})...`);

        // 2. Find a "canonical" section from live pages
        // We look for the most recently updated section of this type
        const liveSection = await prisma.section.findFirst({
            where: {
                type: template.type,
                // Optional: exclude empty content?
                // content: { not: {} } 
            },
            orderBy: { updatedAt: 'desc' }
        });

        if (liveSection) {
            console.log(`   -> Found live example from Page ID: ${liveSection.pageId}`);

            // 3. Update the template's defaultProps
            // We use the live content as the new default
            const contentToCopy = liveSection.content || {};

            // If template has existing defaultProps, we probably shouldn't overwrite if it's "better",
            // but the user's specific request is "Every section... must have defaultProps populated with SAME text/media... currently used on live".
            // So we overwrite.

            await prisma.sectionTemplate.update({
                where: { id: template.id },
                data: {
                    defaultProps: contentToCopy
                }
            });
            console.log(`   -> Updated defaultProps.`);
        } else {
            console.log(`   -> No live section found. Skipping.`);
        }
    }

    console.log("Sync Complete.");
}

syncLibraryDefaults()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
