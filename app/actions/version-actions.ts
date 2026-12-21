'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { createLog } from './log-actions'

// Max versions to keep per page to prevent DB bloat
const MAX_VERSIONS = 20

export async function createPageSnapshot(pageId: string, note?: string) {
    await requireAdmin();
    try {
        console.log(`[Version] Creating snapshot for page: ${pageId}`)

        // 1. Fetch full page data (Page + Sections)
        const page = await prisma.page.findUnique({
            where: { id: pageId },
            include: {
                sections: { orderBy: { sortOrder: 'asc' } }
            }
        })

        if (!page) {
            console.error(`[Version] Page not found: ${pageId}`)
            return { success: false, error: 'Page not found' }
        }

        // 2. Prepare Snapshot Data
        // We separate page fields and sections for cleaner structure in JSON
        const { sections, ...pageFields } = page
        const snapshot = {
            page: pageFields,
            sections: sections
        }

        // 3. Create Version
        await prisma.pageVersion.create({
            data: {
                pageId,
                snapshot: snapshot as any, // Json type
                note: note || 'Auto-save',
                editor: 'Admin' // TODO: Pass user info if available
            }
        })

        // 4. Prune Old Versions (Keep last MAX_VERSIONS)
        const count = await prisma.pageVersion.count({ where: { pageId } })
        if (count > MAX_VERSIONS) {
            const excess = count - MAX_VERSIONS
            // Find oldest IDs
            const oldVersions = await prisma.pageVersion.findMany({
                where: { pageId },
                orderBy: { createdAt: 'asc' },
                take: excess,
                select: { id: true }
            })

            if (oldVersions.length > 0) {
                await prisma.pageVersion.deleteMany({
                    where: { id: { in: oldVersions.map(v => v.id) } }
                })
                console.log(`[Version] Pruned ${oldVersions.length} old versions`)
            }
        }

        return { success: true }

    } catch (error) {
        console.error('[Version] Failed to create snapshot:', error)
        // We return success: false but typically don't want to block the main action
        return { success: false, error: 'Snapshot failed' }
    }
}

export async function getVersions(pageId: string) {
    try {
        const versions = await prisma.pageVersion.findMany({
            where: { pageId },
            orderBy: { createdAt: 'desc' },
            select: {
                id: true,
                createdAt: true,
                note: true,
                editor: true
            }
        })
        return { success: true, versions }
    } catch (error) {
        return { success: false, error: 'Failed to fetch versions' }
    }
}

export async function restoreVersion(versionId: string) {
    await requireAdmin();
    try {
        console.log(`[Version] Restoring version: ${versionId}`)

        // 1. Get Snapshot
        const version = await prisma.pageVersion.findUnique({
            where: { id: versionId }
        })

        if (!version || !version.snapshot) {
            return { success: false, error: 'Version not found or empty' }
        }

        const snapshot = version.snapshot as any
        const snapPage = snapshot.page
        const snapSections = snapshot.sections || []

        const pageId = version.pageId

        // 2. Transaction: Restore
        await prisma.$transaction(async (tx) => {
            // A. Restore Page Metadata
            // Exclude non-updatable fields like id, createdAt
            const { id, createdAt, updatedAt, ...updatableFields } = snapPage

            await tx.page.update({
                where: { id: pageId },
                data: updatableFields
            })

            // B. Restore Sections
            // Delete all current sections
            await tx.section.deleteMany({
                where: { pageId }
            })

            // Create items from snapshot
            // We strip IDs to let Prisma generate new ones, OR we can try to keep IDs.
            // Keeping IDs is risky if they were hard-deleted (ok if we strictly deleted them just now).
            // Better to generate NEW IDs to avoid any conflict with other tables if references existed?
            // Actually, for content reliability, let's regenerate IDs but keep the structure.
            // *Correction*: Deep linking inside content might rely on Section IDs (e.g. anchor links).
            // Ideally we try to restore with same ID. Prisma `create` allows manual ID.

            for (const section of snapSections) {
                await tx.section.create({
                    data: {
                        id: section.id, // Try to restore exact ID
                        pageId: pageId, // Ensure it links to this page
                        type: section.type,
                        sortOrder: section.sortOrder,
                        isHidden: section.isHidden,
                        content: section.content,
                        createdAt: section.createdAt ? new Date(section.createdAt) : undefined,
                        updatedAt: new Date() // New update time
                    }
                })
            }
        })

        // 3. Create a "Restored" snapshot to mark this event? 
        // Optional, but good practice.
        await createPageSnapshot(pageId, `Restored from ${new Date(version.createdAt).toLocaleString()}`)

        // 4. Revalidate
        revalidatePath(`/admin/pages/${pageId}/builder`)
        revalidatePath('/admin/pages')
        revalidatePath('/') // Global
        revalidatePath(`/${snapPage.slug}`) // Targeted public page

        await createLog('INFO', 'PAGE', `Restored version for page ${snapPage.title}`, { versionId, pageId })

        return { success: true }

    } catch (error) {
        console.error('[Version] Restore failed:', error)
        await createLog('ERROR', 'PAGE', `Failed to restore version ${versionId}`, { error })
        return { success: false, error: 'Restore failed' }
    }
}
