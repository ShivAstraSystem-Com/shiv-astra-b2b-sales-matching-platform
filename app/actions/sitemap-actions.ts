'use server';

import { prisma } from '@/lib/prisma';

export interface SitemapPageData {
    slug: string;
    title: string;
}

/**
 * Fetch all active pages for sitemap display
 * Excludes admin, system, and draft pages
 */
export async function getSitemapPages(): Promise<SitemapPageData[]> {
    const pages = await prisma.page.findMany({
        where: {
            status: 'published',
            NOT: {
                OR: [
                    { slug: { startsWith: 'admin' } },
                    { type: 'system' },
                ]
            }
        },
        select: {
            slug: true,
            title: true,
            menuOrder: true,
        },
        orderBy: {
            menuOrder: 'asc'
        }
    });

    return pages.map(page => ({
        slug: page.slug,
        title: page.title
    }));
}
