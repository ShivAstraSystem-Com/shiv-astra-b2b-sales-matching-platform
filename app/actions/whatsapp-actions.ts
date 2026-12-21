'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { revalidatePath } from "next/cache"
import { prisma } from '@/lib/prisma'

export async function getWhatsAppMessage(key: string, pageSlug: string, sectionId: string, label: string, defaultMessage: string = "") {
    try {
        // First, ensure button is registered
        await registerWhatsAppButton(key, pageSlug, sectionId, label, defaultMessage);

        // Check for override
        const override = await prisma.whatsAppMessageOverride.findUnique({
            where: { messageKey: key }
        });

        if (override) return override.message;

        // Fallback to registry default (dynamic default) or global default
        // For now, return dynamic default passed from frontend or empty
        return defaultMessage;

    } catch (error) {
        console.error(`[WhatsAppRegistry] Error resolving message:`, error);
        return defaultMessage;
    }
}

export async function registerWhatsAppButton(key: string, pageSlug: string, sectionId: string, label: string, defaultMsg: string) {
    try {
        await prisma.whatsAppButtonRegistry.upsert({
            where: { messageKey: key },
            update: {
                lastSeenAt: new Date(),
                // Update details if they changed (optional, but good for keeping sync)
                pageSlug,
                sectionId,
                label,
                defaultMessage: defaultMsg
            },
            create: {
                messageKey: key,
                pageSlug,
                sectionId,
                label,
                defaultMessage: defaultMsg
            }
        });
    } catch (error) {
        // Silently fail to not break frontend
        console.error(`[WhatsAppRegistry] Failed to register:`, error);
    }
}

export async function getWhatsAppOverrides() {
    try {
        const overrides = await prisma.whatsAppMessageOverride.findMany();
        return { success: true, overrides };
    } catch (error) {
        return { success: false, error: "Failed to fetch overrides" };
    }
}

export async function getWhatsAppRegistry() {
    try {
        const items = await prisma.whatsAppButtonRegistry.findMany({
            orderBy: { lastSeenAt: 'desc' }
        });
        return { success: true, items };
    } catch (error) {
        return { success: false, error: "Failed to fetch registry" };
    }
}

export async function setWhatsAppOverride(key: string, message: string) {
    await requireAdmin();
    try {
        await prisma.whatsAppMessageOverride.upsert({
            where: { messageKey: key },
            update: { message },
            create: { messageKey: key, message }
        });
        revalidatePath('/admin/whatsapp');
        revalidatePath('/'); // Global revalidate might be expensive, but ensures frontend updates
        return { success: true };
    } catch (error) {
        console.error('Error setting override:', error);
        return { success: false, error: "Failed to save override" };
    }
}

export async function deleteWhatsAppOverride(key: string) {
    await requireAdmin();
    try {
        await prisma.whatsAppMessageOverride.delete({
            where: { messageKey: key }
        });
        revalidatePath('/admin/whatsapp');
        revalidatePath('/');
        return { success: true };
    } catch (error) {
        console.error('Error deleting override:', error);
        return { success: false, error: "Failed to delete override" };
    }
}
