import { notFound, redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { SectionRenderer } from '@/components/sections/section-renderer';
import { fetchGoogleReviews } from '@/lib/google-places';
import { getSiteUrl } from '@/lib/site-config';
import { Metadata } from 'next';

export const revalidate = 3600; // Incrementally statically regenerate every hour


// Define Props
interface PageProps {
    params: Promise<{
        slug: string[];
    }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const slugPath = Array.isArray(slug) ? slug.join('/') : slug;

    const [page, seoSettings, globalSettings] = await Promise.all([
        prisma.page.findFirst({
            where: {
                slug: slugPath,
                status: 'published'
            }
        }),
        prisma.seoSettings.findUnique({ where: { id: 'seo' } }),
        prisma.globalSettings.findUnique({ where: { id: 'global' } })
    ]);

    if (!page) {
        return {
            title: 'Page Not Found | ShivAstra',
        };
    }

    const title = page.metaTitle || seoSettings?.defaultMetaTitle || page.title + " | ShivAstra";
    const description = page.metaDescription || seoSettings?.defaultMetaDescription || undefined;

    // Open Graph Logic
    const ogTitle = page.ogTitle || page.metaTitle || seoSettings?.defaultMetaTitle || title;
    const ogDescription = page.ogDescription || page.metaDescription || seoSettings?.defaultMetaDescription || description;
    const ogImage = page.ogImage || seoSettings?.defaultOgImage;

    // Twitter Logic
    const twitterCard = (page.twitterCard as any) || 'summary_large_image';
    const twitterImage = page.twitterImage || ogImage;

    const siteUrl = getSiteUrl();
    const canonicalUrl = `${siteUrl}/${slugPath}`;

    return {
        title,
        description,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            title: ogTitle || undefined,
            description: ogDescription || undefined,
            url: canonicalUrl,
            images: ogImage ? [{ url: ogImage }] : undefined,
            siteName: globalSettings?.siteName || 'ShivAstra',
            locale: 'en_US',
            type: 'website',
        },
        twitter: {
            card: twitterCard,
            title: ogTitle || undefined, // Twitter often uses OG title if not specified
            description: ogDescription || undefined,
            images: twitterImage ? [twitterImage] : undefined,
        },
        robots: seoSettings?.robotsTxt ? {
            index: true,
            follow: true,
        } : undefined
    };
}

export default async function DynamicPage({ params }: PageProps) {
    const { slug } = await params;
    // Join slug array with '/' to match database format
    const slugPath = Array.isArray(slug) ? slug.join('/') : slug;

    // Canonicalize /home to /
    if (slugPath === 'home' || slugPath === '/home') {
        redirect('/');
    }

    const page = await prisma.page.findFirst({
        where: {
            slug: slugPath,
            status: 'published'
        },
        include: {
            sections: {
                orderBy: {
                    sortOrder: 'asc',
                },
            },
        },
    });

    if (!page) {
        notFound();
    }

    const [settings, paymentSettings] = await Promise.all([
        prisma.globalSettings.findFirst(),
        prisma.paymentSettings.findFirst()
    ]);

    // Prepare sections with server-side data
    // Note: The SectionRenderer expects 'content' property for props, 
    // but legacy sections might have flat props. Auto-healer handles some, 
    // but here we ensure data injection (like reviews) happens before rendering.
    const sectionsWithData = await Promise.all(page.sections.map(async (section) => {
        // Safe access to content. If it's a string (old JSON), parse it
        let content: Record<string, any>;

        if (typeof section.content === 'string') {
            try {
                content = JSON.parse(section.content);
            } catch {
                content = {};
            }
        } else {
            content = (section.content as Record<string, any>) || {};
        }

        // If content has 'props' (new structure), use that. Otherwise treat content as props (legacy)
        // Ensure props is always an object
        let props: Record<string, any>;
        if (content.props && typeof content.props === 'object') {
            props = content.props;
        } else if (typeof content === 'object' && !Array.isArray(content)) {
            props = content;
        } else {
            props = {};
        }

        // Inject Google Reviews if applicable
        // Casting settings to any because the Prisma client might be stale in dev
        const s = settings as any;
        if (section.type === 'review_marquee' && s?.googlePlacesApiKey && s?.googlePlaceId) {
            const reviews = await fetchGoogleReviews(s.googlePlacesApiKey, s.googlePlaceId);
            if (reviews.length > 0) {
                props.reviews = reviews;
                props.showGoogleLink = true;
            }
        }

        // Inject sitemap pages if applicable
        if (section.type === 'studio2__sitemap') {
            const { getSitemapPages } = await import('@/app/actions/sitemap-actions');
            const sitemapPages = await getSitemapPages();
            props.pages = sitemapPages;
        }

        // Re-assemble section with injected props
        // If it was new structure, put props back in content.props
        // If it was legacy, put props back in content
        if (typeof content === 'object' && !Array.isArray(content) && 'props' in content) {
            content.props = props;
        } else {
            content = props;
        }

        return {
            ...section,
            id: section.id,
            type: section.type,
            content: content,
            isHidden: (section as any).isHidden
        };
    }));

    // STRICT FILTER: Only show visible sections
    // explicit check for true to handle null/undefined as visible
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

    // ---------------------------

    console.log(`[PublicRender] Page: ${slugPath} | ID: ${page.id} | Sections: ${sectionsWithData.length} | Time: ${new Date().toISOString()}`);
    console.log(`[PublicRender] First Section ID: ${visibleSections[0]?.id}`);

    // Check for theme override (forceDark)
    const themeOverride = (page as any).themeOverride as { forceDark?: boolean } | null;
    const isDark = themeOverride?.forceDark;

    return (
        <div className={`min-h-screen ${isDark ? 'dark bg-slate-950 text-white scheme-dark' : ''}`}>
            <SectionRenderer
                sections={visibleSections}
                viewMode="desktop" // Server-side rendering defaults to desktop view
                componentProps={{
                    ...(settings || {}),
                    paymentSettings: paymentSettings || undefined
                }}
            />
        </div>
    );
}
