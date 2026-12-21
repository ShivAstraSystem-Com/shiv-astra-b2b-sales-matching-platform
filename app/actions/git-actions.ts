'use server';

import { GitManager } from '@/lib/git-manager';
import { requireAdmin } from '@/lib/admin-auth';
import { revalidatePath } from 'next/cache';

export async function createGitBackupAction(message: string) {
    try {
        await requireAdmin({ masterOnly: true });
        if (!message || message.trim().length === 0) {
            return { success: false, error: 'Commit message is required' };
        }

        const result = await GitManager.createCommit(message);

        if (result.success) {
            revalidatePath('/admin/backups');
            return { success: true, hash: result.hash };
        }
        return { success: false, error: result.error };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function getGitHistoryAction() {
    try {
        await requireAdmin({ masterOnly: true });
        const commits = await GitManager.getRecentCommits(10);
        return { success: true, commits };
    } catch (error: any) {
        return { success: false, error: error.message, commits: [] };
    }
}

export async function getGitStatusAction() {
    try {
        await requireAdmin({ masterOnly: true });
        const status = await GitManager.getStatus();
        return { success: true, status };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function pullGitChangesAction() {
    try {
        await requireAdmin({ masterOnly: true });
        const result = await GitManager.pullLatest();
        if (result.success) {
            revalidatePath('/admin/backups');
            return { success: true };
        }
        return { success: false, error: result.error };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}
