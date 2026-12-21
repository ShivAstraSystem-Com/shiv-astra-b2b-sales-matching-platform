'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { createPageSnapshot } from "./version-actions"
import { createLog } from "./log-actions"
import { isProtectedPage } from "@/lib/protected-pages"

// Helper to revalidate public page
async function revalidatePublicPage(pageId: string) {
    const page = await prisma.page.findUnique({
        where: { id: pageId },
        select: { slug: true }
    })

    if (page) {
        try {
            // Fix: Ensure we don't double-slash for root or generate invalid paths
            const slug = page.slug === '/' ? '' : page.slug.replace(/^\//, ''); // Normalized slug
            const path = slug === '' ? '/' : `/${slug}`;

            console.log(`[Revalidate] Public Page: ${path} (ID: ${pageId})`);

            // Aggressive revalidation strategy
            revalidatePath(path, 'page') // Revalidate specific page
            revalidatePath(path) // Revalidate path (default: both page and layout)
            revalidatePath('/', 'layout') // Revalidate root layout

            // If nested path (contains /), also revalidate parent paths
            if (slug.includes('/')) {
                const parts = slug.split('/');
                for (let i = 1; i < parts.length; i++) {
                    const parentPath = '/' + parts.slice(0, i).join('/');
                    revalidatePath(parentPath);
                }
            }
        } catch (error) {
            console.error(`[Revalidate] Failed to revalidate public page ${pageId}:`, error);
            // Do not throw, allow action to complete
        }
    }
}

// Helper: Deep Merge
function deepMerge(target: any, source: any): any {
    const isObject = (obj: any) => obj && typeof obj === 'object';

    if (!isObject(target) || !isObject(source)) {
        return source;
    }

    Object.keys(source).forEach(key => {
        const targetValue = target[key];
        const sourceValue = source[key];

        if (Array.isArray(targetValue) && Array.isArray(sourceValue)) {
            target[key] = sourceValue;
        } else if (isObject(targetValue) && isObject(sourceValue)) {
            target[key] = deepMerge(Object.assign({}, targetValue), sourceValue);
        } else {
            target[key] = sourceValue;
        }
    });

    return target;
}

export async function createSection(pageId: string, type: string, content: any = {}) {
    await requireAdmin();
    try {
        // GUARDRAIL: Protected Pages
        if (type.startsWith('kit_')) {
            const page = await prisma.page.findUnique({ where: { id: pageId } });
            if (page && isProtectedPage(page.slug)) {
                console.warn(`[GUARDRAIL] Prevented adding '${type}' to protected page '${page.slug}'`);
                return { success: false, error: "This page is protected. You cannot add generic kit sections to it." };
            }
        }
        // Get current max sort order
        const maxSort = await prisma.section.findFirst({
            where: { pageId },
            orderBy: { sortOrder: 'desc' },
            select: { sortOrder: true }
        })

        const newSortOrder = (maxSort?.sortOrder ?? -1) + 1

        // Fetch template defaults
        const template = await prisma.sectionTemplate.findUnique({
            where: { type }
        });

        // Merge defaults with provided content
        // If content is {}, we get defaults.
        // If content has some keys, they override defaults.
        const defaultProps = (template?.defaultProps as any) || {};
        const finalContent = deepMerge(defaultProps, content);

        const section = await prisma.section.create({
            data: {
                pageId,
                type,
                content: finalContent,
                sortOrder: newSortOrder
            }
        })

        try {
            revalidatePath(`/admin/pages/${pageId}/builder`)
            revalidatePath(`/admin/pages`)
            await revalidatePublicPage(pageId)
            await createPageSnapshot(pageId, `Section Added: ${type}`)
        } catch (revError) {
            console.error(`[CreateSection] Revalidation failed (non-fatal):`, revError)
        }
        await createLog('INFO', 'SECTION', `Added section ${type}`, { pageId })

        return { success: true, section }
    } catch (error) {
        console.error("Create Section Error:", error)
        await createLog('ERROR', 'SECTION', `Failed to create section ${type}`, { pageId, error })
        return { success: false, error: "Failed to create section" }
    }
}

export async function updateSection(id: string, content: any) {
    await requireAdmin();
    try {
        // 1. Fetch existing content
        const existingSection = await prisma.section.findUnique({
            where: { id },
            select: { content: true }
        });

        if (!existingSection) {
            return { success: false, error: "Section not found" };
        }

        // 2. Deep Merge (Preserve formatting/other keys)
        // existing.content is JsonValue, cast to any
        const currentContent = existingSection.content as any || {};
        const mergedContent = deepMerge(currentContent, content);

        const section = await prisma.section.update({
            where: { id },
            data: { content: mergedContent }
        })

        revalidatePath(`/admin/pages/${section.pageId}/builder`)
        await revalidatePublicPage(section.pageId)
        await createPageSnapshot(section.pageId, `Section Updated`)
        await createLog('INFO', 'SECTION', `Updated section`, { sectionId: id, pageId: section.pageId })

        // Auto-Index
        import('@/lib/search/indexer').then(({ indexPage }) => indexPage(section.pageId));

        return { success: true, section }
    } catch (error) {
        console.error("Update Section Error:", error)
        await createLog('ERROR', 'SECTION', `Failed to update section`, { sectionId: id, error })
        return { success: false, error: "Failed to update section" }
    }
}

export async function deleteSection(id: string, pageId: string) {
    await requireAdmin();
    try {
        console.log(`[Action] Deleting section: ${id} from page ${pageId}`);
        // 1. Strict Delete (ensure it belongs to page)
        const result = await prisma.section.deleteMany({
            where: {
                id: id,
                pageId: pageId
            }
        })

        if (result.count === 0) {
            console.warn(`[Action] Section not found or mismatch: ${id}`);
            return { success: false, error: `Section not found. Debug: ID=${id}, PageID=${pageId}` };
        }

        console.log(`[Action] Deleted section: ${id}`);

        // 2. Revalidate
        await revalidatePublicPage(pageId)
        revalidatePath(`/admin/pages/${pageId}/builder`)
        await createPageSnapshot(pageId, `Section Deleted`)
        await createLog('INFO', 'SECTION', `Deleted section`, { sectionId: id, pageId })

        return { success: true, deletedId: id }
    } catch (error) {
        console.error("Delete Section Error:", error)
        await createLog('ERROR', 'SECTION', `Failed to delete section`, { sectionId: id, error })
        return { success: false, error: "Failed to delete section" }
    }
}

export async function reorderSections(pageId: string, orderedIds: string[]) {
    await requireAdmin();
    try {
        if (!orderedIds.length) return { success: true }
        console.log(`[Action] Reordering ${orderedIds.length} sections on page ${pageId}`);

        // STRICT TRANSACTION: Update all sortOrders, ensuring they belong to this pageId
        // We use updateMany with pageId guard to prevent cross-page contamination
        const transaction = orderedIds.map((id, index) =>
            prisma.section.updateMany({
                where: {
                    id: id,
                    pageId: pageId // Guard
                },
                data: { sortOrder: index }
            })
        )

        await prisma.$transaction(transaction)
        console.log(`[Action] Reorder transaction complete`);

        revalidatePath(`/admin/pages/${pageId}/builder`)
        await revalidatePublicPage(pageId)
        // Optional: Reordering spam might create too many versions? 
        // Let's debounce in UI? No, server is safe.
        await createPageSnapshot(pageId, `Sections Reordered`)

        return { success: true }
    } catch (error) {
        console.error("Reorder Sections Error:", error)
        await createLog('ERROR', 'SECTION', `Failed to reorder sections`, { pageId, error })
        return { success: false, error: "Failed to reorder sections" }
    }
}

export async function toggleSectionVisibility(sectionId: string, isHidden: boolean) {
    await requireAdmin();
    try {
        console.log(`[Action] Toggling visibility for section ${sectionId} to ${isHidden}`);
        const section = await prisma.section.update({
            where: { id: sectionId },
            data: { isHidden }
        });

        revalidatePath(`/admin/pages/${section.pageId}/builder`)
        revalidatePath('/', 'layout') // Force global revalidation
        await revalidatePublicPage(section.pageId)
        await createPageSnapshot(section.pageId, `Section Visibility: ${isHidden ? 'Hidden' : 'Visible'}`)

        return { success: true, section }
    } catch (error) {
        console.error("Failed to toggle section visibility:", error)
        return { success: false, error: "Failed to toggle visibility" }
    }
}

