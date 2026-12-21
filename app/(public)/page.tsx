import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { HomeClientWrapper } from './home-client-wrapper';
import { getSiteUrl } from '@/lib/site-config';

import { Metadata } from 'next';

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
    const isBuild = process.env.NEXT_PHASE === 'phase-production-build' || process.env.npm_lifecycle_event === 'build';

    if (isBuild) {
        return {
            title: "ShivAstra System",
            description: "AI Automation Platform"
        }
    }

    const [page, seoSettings, globalSettings] = await Promise.all([
        prisma.page.findUnique({ where: { slug: '/' } }),
        prisma.seoSettings.findUnique({ where: { id: 'seo' } }),
        prisma.globalSettings.findUnique({ where: { id: 'global' } })
    ]);

    if (!page) return { title: 'Home | ShivAstra' };

    const title = page.metaTitle || seoSettings?.defaultMetaTitle || "ShivAstra System";
    const description = page.metaDescription || seoSettings?.defaultMetaDescription || undefined;

    // Open Graph Logic
    const ogTitle = page.ogTitle || page.metaTitle || seoSettings?.defaultMetaTitle || title;
    const ogDescription = page.ogDescription || page.metaDescription || seoSettings?.defaultMetaDescription || description;
    const ogImage = page.ogImage || seoSettings?.defaultOgImage;

    // Twitter Logic
    const twitterCard = (page.twitterCard as any) || 'summary_large_image';
    const twitterImage = page.twitterImage || ogImage;

    const siteUrl = getSiteUrl();

    return {
        title,
        description,
        alternates: {
            canonical: siteUrl,
        },
        openGraph: {
            title: ogTitle || undefined,
            description: ogDescription || undefined,
            url: siteUrl,
            images: ogImage ? [{ url: ogImage }] : undefined,
            siteName: globalSettings?.siteName || 'ShivAstra',
            locale: 'en_US',
            type: 'website',
        },
        twitter: {
            card: twitterCard,
            title: ogTitle || undefined,
            description: ogDescription || undefined,
            images: twitterImage ? [twitterImage] : undefined,
        },
        verification: {
            google: seoSettings?.googleSiteVerification,
            other: {
                "msvalidate.01": seoSettings?.bingSiteVerification || "",
            },
        }
    };
}

export default async function HomePage() {
    const isBuild = process.env.NEXT_PHASE === 'phase-production-build' || process.env.npm_lifecycle_event === 'build';

    if (isBuild) {
        return (
            <main>
                <h1>ShivAstra System</h1>
            </main>
        )
    }

    const page = await prisma.page.findUnique({
        where: { slug: '/' },
        include: {
            sections: {
                orderBy: { sortOrder: 'asc' }
            }
        }
    });

    if (!page) notFound();

    // Prepare sections
    const sectionsWithData = page.sections.map((section: any) => {
        let content = (section.content as Record<string, any>) || {};
        const props = content.props || content;
        if (content.props) content.props = props;
        else content = props;

        // Ensure ID is passed for keying
        return { ...section, content, isHidden: (section as any).isHidden };
    });

    // STRICT FILTER: Only show visible sections
    const visibleSections = sectionsWithData.filter((s: any) => s.isHidden !== true);

    // --- MEDIA SEO INJECTION ---
    // 1. Collect all potential image URLs
    const imageUrls = new Set<string>();
    const keysToCheck = ['image', 'imageUrl', 'src', 'backgroundImage', 'coverImage', 'thumbnail', 'iconImage', 'itemImage'];

    const collectUrls = (obj: any) => {
        if (!obj || typeof obj !== 'object') return;
        keysToCheck.forEach(key => {
            let val = obj[key];
            if (val && typeof val === 'object' && val.src) val = val.src; // Handle {src} pattern

            if (typeof val === 'string' && (val.startsWith('/') || val.startsWith('http'))) {
                imageUrls.add(val);
            }
        });
        Object.values(obj).forEach(val => collectUrls(val));
    };
    visibleSections.forEach(s => collectUrls(s.content));

    // 2. Fetch Alt Text from DB
    if (imageUrls.size > 0) {
        const assets = await prisma.mediaAsset.findMany({
            where: { url: { in: Array.from(imageUrls) } },
            select: { url: true, altText: true }
        });

        const altMap = assets.reduce((acc, curr) => {
            if (curr.altText) acc[curr.url] = curr.altText;
            return acc;
        }, {} as Record<string, string>);

        // 3. Inject Alt Text into props
        const injectAlt = (obj: any) => {
            if (!obj || typeof obj !== 'object') return;
            keysToCheck.forEach(key => {
                let url = obj[key];
                if (url && typeof url === 'object' && url.src) url = url.src;

                if (typeof url === 'string' && altMap[url]) {
                    // Determine inject key: src -> alt, others -> [key]Alt
                    const altKey = key === 'src' ? 'alt' : `${key}Alt`;
                    // Only inject if not already present
                    if (!obj[altKey]) {
                        obj[altKey] = altMap[url];
                    }
                }
            });
            Object.values(obj).forEach(val => injectAlt(val));
        };
        visibleSections.forEach(s => injectAlt(s.content));
    }
    // ---------------------------

    console.log(`[PublicRender] Home | Total: ${sectionsWithData.length} | Visible: ${visibleSections.length}`);

    return (
        <HomeClientWrapper sections={visibleSections} />
    );
}
