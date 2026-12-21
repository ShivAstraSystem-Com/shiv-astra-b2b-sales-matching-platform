
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { SectionRenderer } from '@/components/sections/section-renderer';
import { fetchGoogleReviews } from '@/lib/google-places';
import { Metadata } from 'next';

export const dynamic = 'force-dynamic';



// Generate Metadata
export async function generateMetadata(): Promise<Metadata> {
    const page = await prisma.page.findUnique({
        where: { slug: 'pricing' },
    });

    if (!page) {
        return {
            title: 'Pricing | ShivAstra',
        };
    }

    return {
        title: page.metaTitle || page.title + " | ShivAstra",
        description: page.metaDescription || undefined,
    };
}

export default async function PricingPage() {
    const page = await prisma.page.findUnique({
        where: { slug: 'pricing' },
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

    const settings = await prisma.globalSettings.findFirst();

    const sectionsWithData = await Promise.all(page.sections.map(async (section) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let content = (section.content as Record<string, any>) || {};
        const props = content.props || content;

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const s = settings as any;
        if (section.type === 'review_marquee' && s?.googlePlacesApiKey && s?.googlePlaceId) {
            const reviews = await fetchGoogleReviews(s.googlePlacesApiKey, s.googlePlaceId);
            if (reviews.length > 0) {
                props.reviews = reviews;
                props.showGoogleLink = true;
            }
        }

        if (content.props) {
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

    // STRICT FILTER
    const visibleSections = sectionsWithData.filter((s: any) => s.isHidden !== true);

    return (
        <div className="min-h-screen">
            <SectionRenderer
                sections={visibleSections}
                viewMode="desktop"
            />
        </div>
    );
}
