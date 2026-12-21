'use server';

import { BackupManager } from '@/lib/backup-manager';
import { requireAdmin } from '@/lib/admin-auth';
import { revalidatePath } from 'next/cache';

export async function createBackupAction(name: string) {
    try {
        await requireAdmin({ masterOnly: true });
        const id = await BackupManager.createBackup(name);
        revalidatePath('/admin/backups');
        return { success: true, id };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function listBackupsAction() {
    try {
        await requireAdmin({ masterOnly: true });
        const backups = await BackupManager.listBackups();
        return { success: true, backups };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function restoreBackupAction(id: string) {
    try {
        await requireAdmin({ masterOnly: true });
        await BackupManager.restoreBackup(id);
        revalidatePath('/');
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function deleteBackupAction(id: string) {
    try {
        await requireAdmin({ masterOnly: true });
        await BackupManager.deleteBackup(id);
        revalidatePath('/admin/backups');
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}
