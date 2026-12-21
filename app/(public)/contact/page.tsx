import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { SectionRenderer } from '@/components/sections/section-renderer';

export const dynamic = 'force-dynamic';

export default async function ContactPage() {
    const page = await prisma.page.findUnique({
        where: { slug: 'contact' },
        include: {
            sections: {
                orderBy: { sortOrder: 'asc' },
            },
        },
    });

    if (!page) {
        notFound();
    }

    const globalSettings = await prisma.globalSettings.findUnique({
        where: { id: 'global' },
        select: {
            googlePlacesApiKey: true,
            googlePlaceId: true,
            contactEmail: true,
            contactPhone: true,
            address: true
        }
    });

    const integrationSettings = await prisma.integrationSettings.findUnique({
        where: { id: 'integrations' },
        select: {
            turnstileEnabled: true,
            turnstileSiteKey: true
        }
    });

    const sectionsWithData = page.sections.map((section) => {
        let content = (section.content as Record<string, any>) || {};

        // Robustness: Handle stringified JSON (common in seed/manual edits)
        if (typeof content === 'string') {
            try {
                content = JSON.parse(content);
            } catch (e) {
                console.error('Failed to parse section content:', e);
            }
        }

        const props = content.props || content;

        if (content.props) {
            content.props = props;
        } else {
            content = props;
        }

        return {
            ...section,
            content,
            isHidden: (section as any).isHidden
        };
    });

    // STRICT FILTER: Only show visible sections
    const visibleSections = sectionsWithData.filter((s: any) => s.isHidden !== true);

    return (
        <div className="min-h-screen">
            <SectionRenderer
                sections={visibleSections}
                viewMode="desktop"
                componentProps={{
                    ...(globalSettings || {}),
                    turnstileEnabled: integrationSettings?.turnstileEnabled ?? false,
                    turnstileSiteKey: integrationSettings?.turnstileSiteKey || '',
                }}
            />
        </div>
    );
}
