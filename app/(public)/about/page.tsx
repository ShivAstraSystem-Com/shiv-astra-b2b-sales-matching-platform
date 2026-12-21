
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { SectionRenderer } from '@/components/sections/section-renderer';
import { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
    const page = await prisma.page.findUnique({ where: { slug: 'about' } });
    if (!page) return { title: 'About | ShivAstra' };
    return {
        title: page.metaTitle || page.title + " | ShivAstra",
        description: page.metaDescription || undefined,
    };
}

export default async function AboutPage() {
    const page = await prisma.page.findUnique({
        where: { slug: 'about' },
        include: { sections: { orderBy: { sortOrder: 'asc' } } }
    });

    if (!page) notFound();

    const visibleSections = page.sections
        .filter((section: any) => section.isHidden !== true);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
            <SectionRenderer sections={visibleSections} viewMode="desktop" />
        </div>
    );
}
