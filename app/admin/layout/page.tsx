import { getFooterSettings, getHeaderSettings, getThemeSettings } from '@/app/actions'
import { getPages } from '@/app/actions/page-actions'
import { HeaderSettingsForm } from '../settings/header-settings-form'
import { FooterSettingsForm } from '../settings/footer-settings-form'
import { DefaultThemeForm } from './default-theme-form'

export const dynamic = 'force-dynamic'

export default async function LayoutPage() {
    const headerSettings = await getHeaderSettings()
    const footerSettings = await getFooterSettings()
    const themeSettings = await getThemeSettings()
    const allPages = await getPages()

    return (
        <div className="max-w-4xl mx-auto space-y-12 pb-20">
            <h1 className="text-3xl font-bold mb-8 text-gray-900">Layout Configuration</h1>

            {/* Default Theme Section */}
            <section className="bg-white p-6 rounded-lg shadow">
                <DefaultThemeForm settings={themeSettings} />
            </section>

            {/* Header Settings Section */}
            <section className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-semibold mb-4 border-b pb-2 text-gray-900">Header Settings</h2>
                <HeaderSettingsForm settings={headerSettings} pages={allPages} />
            </section>

            {/* Footer Settings Section */}
            <section className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-semibold mb-4 border-b pb-2 text-gray-900">Footer Settings</h2>
                <FooterSettingsForm settings={footerSettings} pages={allPages} />
            </section>

        </div>
    )
}
