'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { createLog } from "./log-actions"

// Get all section templates for the library
export async function getSectionTemplates() {
    try {
        // Use queryRaw to bypass potential schema/client mismatches in dev environments
        // where prisma generate might be blocked.
        const templates = await prisma.$queryRawUnsafe(`
            SELECT type, preview_image_url, thumbnail 
            FROM "SectionTemplate"
        `) as any[];
        return { success: true, templates };
    } catch (error) {
        console.error("Failed to fetch section templates:", error);
        return { success: false, templates: [] };
    }
}

// Update a section template (e.g. preview image)
export async function updateSectionTemplate(type: string, data: { preview_image_url?: string | null }) {
    await requireAdmin();
    try {
        if (!type) {
            return { success: false, error: "Type is required" };
        }

        // Upsert to ensure it exists if it wasn't seeded yet (though it should be)
        // Actually, update is safer if we assume seeding happened. 
        // But if we want to be robust, upsert is better, but we need other required fields.
        // Let's stick to update, assuming templates exist as per 'seed' logic.
        const template = await prisma.sectionTemplate.update({
            where: { type },
            data: {
                preview_image_url: data.preview_image_url
            }
        });

        revalidatePath('/admin/builder');
        await createLog('INFO', 'TEMPLATE', `Updated template ${type}`, { preview_image_url: data.preview_image_url });

        return { success: true, template };
    } catch (error) {
        console.error("Failed to update section template:", error);
        return { success: false, error: "Failed to update template" };
    }
}
