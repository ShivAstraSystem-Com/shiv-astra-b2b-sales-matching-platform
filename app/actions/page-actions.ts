'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { createPageSnapshot } from './version-actions'
import { createLog } from './log-actions'
import { isProtectedPage } from '@/lib/protected-pages'

export async function getPages() {
    return await prisma.page.findMany({
        orderBy: { menuOrder: 'asc' },
        include: {
            _count: { select: { sections: true } },
            children: {
                select: { id: true }
            }
        }
    })
}

export async function getPageBySlug(slug: string) {
    return await prisma.page.findUnique({
        where: { slug },
        include: {
            sections: {
                orderBy: { sortOrder: 'asc' }
            }
        }
    })
}

export async function getPageById(id: string) {
    return await prisma.page.findUnique({
        where: { id },
        include: {
            sections: {
                orderBy: { sortOrder: 'asc' }
            }
        }
    })
}

export async function createPage(formData: FormData) {
    await requireAdmin();
    const normalizeSlug = (s: string) => {
        if (!s || s === '/') return '/';
        let slug = s.toLowerCase().trim()
            .replace(/\s+/g, '-')
            .replace(/\/+/g, '/') // Collapse double slashes
            .replace(/^\/+/, '')  // Remove leading slash
            .replace(/\/+$/, ''); // Remove trailing slash
        return slug || '/';
    }

    const title = formData.get('title') as string
    const rawSlug = formData.get('slug') as string
    const slug = normalizeSlug(rawSlug)
    const parentId = formData.get('parentId') as string || null
    const showInHeader = formData.get('showInHeader') === 'on'
    const showInFooter = formData.get('showInFooter') === 'on'
    const showInPayment = formData.get('showInPayment') === 'on'
    const type = (formData.get('type') as string) || 'normal'
    const metaTitle = formData.get('metaTitle') as string
    const metaDescription = formData.get('metaDescription') as string
    const keywords = formData.get('keywords') as string

    try {
        const page = await prisma.page.create({
            data: {
                title,
                slug,
                status: 'draft',
                parent: parentId && parentId !== 'null' ? { connect: { id: parentId } } : undefined,
                showInHeader,
                showInFooter,
                showPaymentSection: showInPayment,
                type,
                metaTitle,
                metaDescription,
                keywords,
                // Seed with a default Hero Section so the builder isn't empty
                sections: {
                    create: [
                        {
                            type: 'hero_section',
                            sortOrder: 0,
                            content: {
                                props: {
                                    heading: title || "New Page",
                                    subheading: "Start building your content here. Click to edit this section.",
                                    ctaText: "Get Started",
                                    variant: "centered"
                                }
                            }
                        }
                    ]
                }
            }
        })

        revalidatePath('/admin/pages')

        // Auto-Index for Site Guide
        import('@/lib/search/indexer').then(({ indexPage }) => indexPage(page.id));

        return { success: true, page }
    } catch (error) {
        console.error('Failed to create page:', error)
        return { error: 'Failed to create page' }
    }
}

export async function updatePage(id: string, data: {
    title?: string,
    slug?: string,
    status?: string,
    type?: string, // Added type support
    metaTitle?: string,
    metaDescription?: string,
    keywords?: string,
    ogImage?: string,
    ogTitle?: string,
    ogDescription?: string,
    twitterCard?: string,
    twitterImage?: string,
    parentId?: string | null,
    showInHeader?: boolean,
    showInFooter?: boolean,
    showInPayment?: boolean
}) {
    await requireAdmin();
    try {
        const { showInPayment, metaTitle, metaDescription, keywords, ogImage, ogTitle, ogDescription, twitterCard, twitterImage, ...rest } = data

        const normalizeSlug = (s: string) => {
            if (!s || s === '/') return '/';
            let slug = s.toLowerCase().trim()
                .replace(/\s+/g, '-')
                .replace(/\/+/g, '/')
                .replace(/^\/+/, '')
                .replace(/\/+$/, '');
            return slug || '/';
        }

        const updateData: any = {
            ...rest,
            metaTitle,
            metaDescription,
            keywords,
            ogImage,
            ogTitle,
            ogDescription,
            twitterCard,
            twitterImage
        }

        if (data.slug) {
            updateData.slug = normalizeSlug(data.slug)
        }

        if (showInPayment !== undefined) {
            updateData.showPaymentSection = showInPayment
        }

        // Check availability if slug is changing
        if (updateData.slug) {
            const existing = await prisma.page.findUnique({
                where: { slug: updateData.slug }
            })
            if (existing && existing.id !== id) {
                return { success: false, error: 'Slug already exists' }
            }
        }

        const page = await prisma.page.update({
            where: { id },
            data: updateData
        })
        revalidatePath('/admin/pages')
        revalidatePath(`/admin/pages/${id}/builder`)
        // Force revalidation of all critical public pages
        revalidatePath('/')
        revalidatePath('/case-studies')
        revalidatePath('/services')
        revalidatePath('/faq')
        revalidatePath('/agent')
        revalidatePath('/pricing')
        revalidatePath('/payment')
        revalidatePath('/contact')

        await createPageSnapshot(id, `Page Settings Updated`)
        await createLog('INFO', 'PAGE', `Updated page settings: ${page.title}`, { id, updates: data })

        // Auto-Index for Site Guide
        import('@/lib/search/indexer').then(({ indexPage }) => indexPage(id));

        return { success: true, page }
    } catch (error) {
        console.error('Update Page Error:', error)
        await createLog('ERROR', 'PAGE', `Failed to update page ${id}`, { error })
        return { success: false, error: 'Failed to update page' }
    }
}

export async function deletePage(id: string) {
    await requireAdmin();
    try {
        const page = await prisma.page.findUnique({ where: { id } });
        if (page && isProtectedPage(page.slug)) {
            console.warn(`[GUARDRAIL] Prevented deleting protected page '${page.slug}'`);
            return { success: false, error: "This page is protected and cannot be deleted." };
        }

        // 1. Unlink children first (Recursion or just flat unlink?)
        // Constraints usually fail on delete if children exist.
        // We will maintain the children but set them to top level (orphaned but safe)
        await prisma.page.updateMany({
            where: { parentId: id },
            data: { parentId: null }
        })

        // 2. Delete the page (Cascade should handle sections if configured, schema says: onDelete: Cascade for sections)
        await prisma.page.delete({ where: { id } })

        revalidatePath('/admin/pages')
        return { success: true }
    } catch (error) {
        console.error('Delete Page Error:', error)
        return { success: false, error: 'Failed to delete page' }
    }
}

export async function updatePageHierarchy(items: { id: string, parentId: string | null, sortOrder: number }[]) {
    await requireAdmin();
    try {
        const transaction = items.map((item) =>
            prisma.page.update({
                where: { id: item.id },
                data: {
                    parentId: item.parentId,
                    menuOrder: item.sortOrder
                }
            })
        )

        await prisma.$transaction(transaction)
        revalidatePath('/admin/pages')
        revalidatePath('/', 'layout')
        return { success: true }
    } catch (error) {
        console.error('Update Hierarchy Error:', error)
        return { success: false, error: 'Failed to update hierarchy' }
    }
}

export async function duplicatePage(id: string) {
    await requireAdmin();
    try {
        const original = await prisma.page.findUnique({
            where: { id },
            include: { sections: true }
        })

        if (!original) return { success: false, error: 'Page not found' }

        // Find unique slug
        const baseSlug = original.slug + '-copy'
        let newSlug = baseSlug
        let counter = 1

        while (await prisma.page.findUnique({ where: { slug: newSlug } })) {
            counter++
            newSlug = `${baseSlug}-${counter}`
        }

        const newPage = await prisma.page.create({
            data: {
                title: original.title + ' (Copy)',
                slug: newSlug,
                status: 'draft',
                parent: original.parentId ? { connect: { id: original.parentId } } : undefined,
                showInHeader: original.showInHeader,
                showInFooter: original.showInFooter,
                showPaymentSection: original.showPaymentSection,
                type: original.type,
                menuOrder: original.menuOrder + 1, // Place after
                // Content Copy
                sections: {
                    create: original.sections.map(section => ({
                        type: section.type,
                        sortOrder: section.sortOrder,
                        content: section.content ?? {} // Json
                    }))
                }
            }
        })

        revalidatePath('/admin/pages')
        return { success: true, page: newPage }

    } catch (error) {
        console.error('Duplicate Page Error:', error)
        return { success: false, error: 'Failed to duplicate page' }
    }
}
