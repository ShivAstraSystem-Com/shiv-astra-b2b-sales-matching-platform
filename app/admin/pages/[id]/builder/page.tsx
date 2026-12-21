import { prisma } from '@/lib/prisma';
import { getPageById } from '@/app/actions'
import { notFound } from 'next/navigation'
import BuilderClient from './builder-client'

export const dynamic = 'force-dynamic'

export default async function BuilderPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = await params
    const page = await getPageById(resolvedParams.id)

    // Fetch global settings
    const globalSettings = await prisma.globalSettings.findFirst() || {};

    if (!page) {
        notFound()
    }

    return (
        <div className="max-w-[1600px] mx-auto">
            <div className="mb-6 border-b pb-4">
                <h1 className="text-2xl font-bold">Builder: {page.title}</h1>
                <div className="text-sm text-gray-500">/{page.slug} • {page.status}</div>
            </div>

            <BuilderClient page={page} globalSettings={globalSettings} />
        </div>
    )
}
