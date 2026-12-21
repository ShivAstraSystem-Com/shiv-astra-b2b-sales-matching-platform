'use server'

import { prisma } from '@/lib/prisma';
import { requireAdminOrTeam } from '@/lib/admin-auth';
import { revalidatePath } from 'next/cache';

// Helper to get verified current actor (NEVER defaults to SUPER_ADMIN)
async function getCurrentActor() {
    return await requireAdminOrTeam('sales_match');
}

// ----------------------------------------------------------------------
// READ
// ----------------------------------------------------------------------

export async function getDashboardKPIs() {
    await getCurrentActor();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [
        newToday,
        pendingVerification,
        verified,
        matchSearching,
        matchShared,
        noMatch,
        overdue,
        unassigned
    ] = await Promise.all([
        prisma.salesFormSubmission.count({ where: { createdAt: { gte: today }, status: 'NEW' } }),
        prisma.salesFormSubmission.count({ where: { status: 'NEW' } }), // Pending Verification essentially 'NEW'
        prisma.salesFormSubmission.count({ where: { status: 'VERIFIED' } }),
        prisma.salesFormSubmission.count({ where: { status: 'MATCH_FOUND' } }), // Map to Searching? Or create status? Existing: MATCH_FOUND, MATCH_SHARED
        prisma.salesFormSubmission.count({ where: { status: 'MATCH_SHARED' } }),
        prisma.salesFormSubmission.count({ where: { status: 'NO_MATCH' } }),
        prisma.salesFormSubmission.count({ where: { nextActionAt: { lt: new Date() }, status: { not: 'REJECTED' } } }),
        prisma.salesFormSubmission.count({ where: { assignedToTeamUserId: null, assignedToUserId: null, status: { notIn: ['REJECTED', 'NO_MATCH'] } } })
    ]);

    return {
        newToday,
        pendingVerification,
        verified,
        matchSearching,
        matchShared,
        noMatch,
        overdue,
        unassigned
    };
}

export async function getMatchTimeline(salesMatchId: string) {
    await getCurrentActor();
    const timeline = await prisma.salesMatchActivity.findMany({
        where: { salesMatchId },
        orderBy: { createdAt: 'desc' },
        take: 50 // Limit content
    });

    // Resolve Actor Names manually since there is no generic relation
    const userIds = timeline.filter(t => t.actorUserId && t.actorRole !== 'SUPER_ADMIN').map(t => t.actorUserId!);
    const uniqueUserIds = Array.from(new Set(userIds));

    if (uniqueUserIds.length === 0) return timeline;

    // Fetch names from both tables (TeamUser and User)
    const [teamUsers, adminUsers] = await Promise.all([
        prisma.teamUser.findMany({ where: { id: { in: uniqueUserIds } }, select: { id: true, name: true } }),
        prisma.user.findMany({ where: { id: { in: uniqueUserIds } }, select: { id: true, name: true } })
    ]);

    const nameMap = new Map<string, string>();
    teamUsers.forEach(u => nameMap.set(u.id, u.name));
    adminUsers.forEach(u => nameMap.set(u.id, u.name || 'Admin'));

    // map existing objects to new structure with resolved name
    return timeline.map(item => ({
        ...item,
        actorName: item.actorUserId && item.actorUserId === 'admin' ? 'Super Admin' :
            item.actorUserId ? nameMap.get(item.actorUserId) : 'System'
    }));
}

// ----------------------------------------------------------------------
// WRITE (Atomic Actions with Logs)
// ----------------------------------------------------------------------

export async function updateMatchStatus(id: string, newStatus: string, note?: string) {
    const actor = await getCurrentActor();

    try {
        const oldMatch = await prisma.salesFormSubmission.findUnique({ where: { id } });
        if (!oldMatch) return { error: 'Match not found' };

        await prisma.$transaction(async (tx) => {
            // 1. Update Match
            await tx.salesFormSubmission.update({
                where: { id },
                data: {
                    status: newStatus,
                    updatedAt: new Date()
                }
            });

            // 2. Log Activity
            await tx.salesMatchActivity.create({
                data: {
                    salesMatchId: id,
                    actorUserId: actor?.userId,
                    actorRole: actor?.role,
                    type: 'STATUS_CHANGE',
                    message: note || `Changed status from ${oldMatch.status} to ${newStatus}`,
                    metaJson: { from: oldMatch.status, to: newStatus }
                }
            });
        });

        // n8n Hook
        import('@/lib/n8n-client').then(({ sendToN8n }) => {
            sendToN8n('sales.status_changed', {
                matchId: id,
                from: oldMatch.status,
                to: newStatus,
                actor: actor?.name || actor?.userId
            }, 'lead')
        })

        revalidatePath('/admin/sales-forms');
        revalidatePath('/team/sales-match');
        return { success: true };
    } catch (error) {
        console.error('Update Status Error:', error);
        return { error: 'Failed to update status' };
    }
}

export async function assignMatch(id: string, teamUserId: string | null) {
    const actor = await getCurrentActor();

    try {
        await prisma.$transaction(async (tx) => {
            await tx.salesFormSubmission.update({
                where: { id },
                data: { assignedToTeamUserId: teamUserId }
            });

            await tx.salesMatchActivity.create({
                data: {
                    salesMatchId: id,
                    actorUserId: actor?.userId,
                    actorRole: actor?.role,
                    type: 'ASSIGNMENT',
                    message: teamUserId ? `Assigned to team member` : `Unassigned`,
                    metaJson: { teamUserId }
                }
            });
        });

        revalidatePath('/admin/sales-forms');
        revalidatePath('/team/sales-match');
        return { success: true };
    } catch (error) {
        console.error('Assign Match Error:', error);
        return { error: 'Failed to assign' };
    }
}

export async function addMatchNote(id: string, note: string) {
    const actor = await getCurrentActor();

    try {
        await prisma.salesMatchActivity.create({
            data: {
                salesMatchId: id,
                actorUserId: actor?.userId,
                actorRole: actor?.role,
                type: 'NOTE',
                message: note,
            }
        });

        revalidatePath('/admin/sales-forms');
        revalidatePath('/team/sales-match');
        return { success: true };
    } catch (error) {
        console.error('Add Note Error:', error);
        return { error: 'Failed to add note' };
    }
}

export async function updateMatchPriority(id: string, priority: string) {
    await getCurrentActor();

    try {
        await prisma.salesFormSubmission.update({
            where: { id },
            data: { priority }
        });

        // Optional: Log priority change if needed, but maybe less critical for activity stream
        // We'll log it as system/update

        revalidatePath('/admin/sales-forms');
        revalidatePath('/team/sales-match');
        return { success: true };
    } catch (error) {
        console.error('Update Priority Error:', error);
        return { error: 'Failed to update priority' };
    }
}
