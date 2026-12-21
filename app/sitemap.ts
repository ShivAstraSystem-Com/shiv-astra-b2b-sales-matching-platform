import { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';
import { getSiteUrl } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = getSiteUrl().replace(/\/+$/, '');

    const staticRoutes = ['', '/about', '/contact', '/services', '/blog'];
    const seen = new Set<string>();

    const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => {
        const url = `${baseUrl}${route}`;
        seen.add(url);
        return {
            url,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: route === '' ? 1 : 0.8,
        };
    });

    const isBuild =
        process.env.NEXT_PHASE === 'phase-production-build' ||
        process.env.npm_lifecycle_event === 'build';
    if (isBuild) return entries;

    const seo = await prisma.seoSettings.findUnique({ where: { id: 'seo' } });
    if (!seo?.sitemapEnabled) return [];

    const [pages, blogs] = await Promise.all([
        prisma.page.findMany({
            where: { status: 'published' },
            select: { slug: true, updatedAt: true },
        }),
        prisma.blogPost.findMany({
            where: { status: 'published' },
            select: { slug: true, updatedAt: true },
        }),
    ]);

    for (const page of pages) {
        const normalizedSlug = page.slug === '/' ? '' : `/${page.slug.replace(/^\/+/, '')}`;
        const url = `${baseUrl}${normalizedSlug}`;
        if (!seen.has(url)) {
            seen.add(url);
            entries.push({
                url,
                lastModified: page.updatedAt,
                changeFrequency: 'weekly',
                priority: normalizedSlug === '' ? 1 : 0.7,
            });
        }
    }

    for (const blog of blogs) {
        const url = `${baseUrl}/blog/${blog.slug.replace(/^\/+/, '')}`;
        if (!seen.has(url)) {
            seen.add(url);
            entries.push({
                url,
                lastModified: blog.updatedAt,
                changeFrequency: 'weekly',
                priority: 0.6,
            });
        }
    }

    return entries;
}
