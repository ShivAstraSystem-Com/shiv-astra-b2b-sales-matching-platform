'use server';

import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/admin-auth';
import { revalidatePath } from 'next/cache';

export async function resetAllSettings() {
    try {
        await requireAdmin({ masterOnly: true });

        await prisma.globalSettings.deleteMany();
        await prisma.themeSettings.deleteMany();
        await prisma.headerSettings.deleteMany();
        await prisma.footerSettings.deleteMany();
        await prisma.analyticsSettings.deleteMany();
        await prisma.agentSettings.deleteMany();

        revalidatePath('/');
        return { success: true, message: 'All settings have been reset to defaults.' };
    } catch (error: any) {
        console.error('Reset Settings Error:', error);
        return { success: false, error: error?.message || 'Failed to reset settings.' };
    }
}
