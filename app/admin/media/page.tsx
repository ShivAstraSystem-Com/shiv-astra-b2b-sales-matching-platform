import { MediaLibrary } from './media-library'

import { ContentNav } from '../content-nav'

export const dynamic = 'force-dynamic'

export const metadata = {
    title: 'Media Library | ShivAstra Admin',
}

async function getMediaImages() {
    // Placeholder for actual data fetching logic
    return [];
}

export default async function MediaPage() {
    const images = await getMediaImages();

    return (
        <div className="p-8 max-w-7xl mx-auto h-full flex flex-col">
            <ContentNav />
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900">Media Library</h1>
                <p className="text-slate-500 mt-1">Manage and organize all your uploaded assets.</p>
            </div>

            <MediaLibrary />
        </div>
    )
}
