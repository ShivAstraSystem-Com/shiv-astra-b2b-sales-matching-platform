import { getPages } from '@/app/actions'
import { Plus } from 'lucide-react'
import { ContentNav } from '../content-nav'
import { PageManager } from './page-manager'

export const dynamic = 'force-dynamic'

export default async function Pages() {
    const pages = await getPages()

    return (
        <div className="p-8 max-w-7xl mx-auto pb-20">
            <ContentNav />
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Pages</h1> & Menu
                    <p className="text-gray-500 mt-1">Manage your website structure and navigation.</p>
                </div>
            </div>

            <PageManager initialPages={pages} />
        </div>
    )
}
