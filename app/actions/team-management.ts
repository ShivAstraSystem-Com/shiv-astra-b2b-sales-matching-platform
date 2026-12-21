'use server'

import { prisma } from '@/lib/prisma';
import { hashPassword } from '@/lib/auth-utils';
import { requireAdmin } from '@/lib/admin-auth';
import { revalidatePath } from 'next/cache';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

export async function createTeamUser(formData: FormData) {
    try {
        await requireAdmin({ masterOnly: true });
    } catch (e: any) {
        return { error: e.message || 'Forbidden' };
    }
    const name = formData.get('name') as string;
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;
    const moduleKeys = formData.getAll('moduleKeys') as string[];

    if (!name || !username || !password) {
        return { error: 'Name, username, and password are required.' };
    }

    try {
        const passwordHash = await hashPassword(password);

        const newUser = await prisma.teamUser.create({
            data: {
                name,
                username,
                passwordHash,
                permissions: {
                    create: moduleKeys.map(key => ({ moduleKey: key }))
                }
            }
        });

        // Audit log for creation
        await prisma.teamAuditLog.create({
            data: {
                teamUserId: newUser.id,
                action: 'CREATE_ACCOUNT',
                moduleKey: 'ADMIN_TEAM_ACCESS',
                entityId: newUser.id,
                beforeAfter: { name, username, moduleKeys }
            }
        });

        revalidatePath('/admin/team-access');
        return { success: true };
    } catch (e) {
        if (e instanceof PrismaClientKnownRequestError && e.code === 'P2002') {
            return { error: 'Username already exists.' };
        }
        console.error('Create Team User Error:', e);
        return { error: 'Failed to create team user.' };
    }
}

export async function updateTeamUser(id: string, formData: FormData) {
    try {
        await requireAdmin({ masterOnly: true });
    } catch (e: any) {
        return { error: e.message || 'Forbidden' };
    }
    const name = formData.get('name') as string;
    const isActive = formData.get('isActive') === 'on';
    const resetAttempts = formData.get('resetAttempts') === 'on';
    const moduleKeys = formData.getAll('moduleKeys') as string[];
    const password = formData.get('password') as string;

    try {
        const data: { name: string; isActive: boolean; passwordHash?: string; loginAttempts?: number; lockoutUntil?: Date | null } = { name, isActive };
        if (password) {
            data.passwordHash = await hashPassword(password);
        }
        if (resetAttempts) {
            data.loginAttempts = 0;
            data.lockoutUntil = null;
        }

        await prisma.$transaction([
            // Delete old permissions
            prisma.teamPermission.deleteMany({ where: { teamUserId: id } }),
            // Create new ones
            prisma.teamPermission.createMany({
                data: moduleKeys.map(key => ({ teamUserId: id, moduleKey: key }))
            }),
            // Update user
            prisma.teamUser.update({
                where: { id },
                data
            })
        ]);

        // Audit log for update
        await prisma.teamAuditLog.create({
            data: {
                teamUserId: id,
                action: 'UPDATE_ACCOUNT',
                moduleKey: 'ADMIN_TEAM_ACCESS',
                entityId: id,
                beforeAfter: { name, isActive, moduleKeys, resetAttempts, passwordChanged: !!password }
            }
        });

        revalidatePath('/admin/team-access');
        return { success: true };
    } catch (e) {
        console.error('Update Team User Error:', e);
        return { error: 'Failed to update team user.' };
    }
}

export async function deleteTeamUser(id: string) {
    try {
        await requireAdmin({ masterOnly: true });
        // Log before delete (or we won't have the user ID relation if it cascades)
        // Actually, let's just do it since it's a target-based log in this design

        await prisma.teamUser.delete({ where: { id } });

        revalidatePath('/admin/team-access');
        return { success: true };
    } catch (e) {
        console.error('Delete Team User Error:', e);
        return { error: 'Failed to delete team user.' };
    }
}
