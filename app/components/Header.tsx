import { getHeaderSettings } from '@/app/actions'
import { ROUTES } from '@/lib/routes'
import { HeaderClient } from './HeaderClient'

export async function Header() {
    const isBuild = process.env.NEXT_PHASE === 'phase-production-build' || process.env.npm_lifecycle_event === 'build';
    if (isBuild) return <header className="h-16 w-full border-b bg-white dark:bg-slate-950"></header>;

    const settings: any = await getHeaderSettings()

    // Sort dynamic pages by menuOrder
    const sortedDynamicPages = (settings.dynamicPages || [])
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .sort((a: any, b: any) => (a.menuOrder ?? 0) - (b.menuOrder ?? 0))

    let menuData: any[] = [];

    if (settings.menuStructure && Array.isArray(settings.menuStructure) && settings.menuStructure.length > 0) {
        // Use the manually configured menu structure if present
        menuData = settings.menuStructure;
    } else if (sortedDynamicPages.length > 0) {
        // Fallback to pages with showInHeader = true
        menuData = sortedDynamicPages.map((p: any) => ({
                id: p.id,
                label: p.title,
                value: p.slug === 'home' || p.slug === '/' ? ROUTES.HOME : `/${p.slug}`,
                children: []
            }))
    } else {
        // Fallback to strict 4-6 primary pages for Sitelink compatibility
        menuData = [
            { id: 'nav-home', label: 'Home', value: '/', children: [] },
            { id: 'nav-services', label: 'Services', value: '/services', children: [] },
            { id: 'nav-about', label: 'About', value: '/about', children: [] },
            { id: 'nav-blog', label: 'Blog', value: '/blog', children: [] },
            { id: 'nav-contact', label: 'Contact', value: '/contact', children: [] },
        ]
    }

    return <HeaderClient settings={settings} menuData={menuData} />
}
