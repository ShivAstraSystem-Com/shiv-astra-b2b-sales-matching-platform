import { getPages } from '@/app/actions/page-actions'
import BuilderLibraryClient from './builder-library-client'
import { ContentNav } from '../content-nav'

export const dynamic = 'force-dynamic'

export default async function BuilderLibraryPage() {
    const pages = await getPages()

    return (
        <div className="h-full flex flex-col p-8 max-w-7xl mx-auto">
            <ContentNav />
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Page Builder Library</h1>
                <p className="text-gray-500">Browse all available sections and add them directly to your pages.</p>
            </div>

            <div className="flex-1 min-h-0">
                <BuilderLibraryClient pages={pages} />
            </div>
        </div>
    )
}
