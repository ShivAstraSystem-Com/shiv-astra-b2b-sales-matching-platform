import { getBusinessSettings } from '@/app/actions/seo-actions'
import { getGlobalSettings } from '@/app/actions'
import { BusinessSettingsForm } from './business-settings-form'
import { GlobalSettingsForm } from '../settings/global-settings-form'
import { ConfigNav } from '../config-nav'

export const dynamic = 'force-dynamic'

export default async function BusinessPage() {
    const settings = await getBusinessSettings()
    const globalSettings = await getGlobalSettings()

    return (
        <div className="p-8 max-w-4xl mx-auto space-y-8">
            <ConfigNav />
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Business Information & Site Identity</h1>
                <p className="mt-2 text-gray-600">Manage your site identity, business location, and contact details.</p>
            </div>

            <section className="bg-white p-8 rounded-xl shadow-sm border border-border">
                <h2 className="text-xl font-bold mb-6 text-gray-900 border-b pb-4">Global Site Settings</h2>
                <GlobalSettingsForm settings={globalSettings} />
            </section>

            <section className="bg-white p-8 rounded-xl shadow-sm border border-border">
                <h2 className="text-xl font-bold mb-6 text-gray-900 border-b pb-4">Business Schema & SEO</h2>
                <BusinessSettingsForm settings={settings} />
            </section>
        </div>
    )
}
