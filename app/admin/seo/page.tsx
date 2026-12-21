import { getSeoSettings } from '@/app/actions/seo-actions'
import { SeoSettingsForm } from './seo-settings-form'
import { PerformanceDashboard } from '../settings/performance-dashboard'
import { AnalyticsSettingsForm } from '../settings/analytics-settings-form'
import { getAnalyticsSettings } from '@/app/actions/analytics-actions'
import { ConfigNav } from '../config-nav'

export const dynamic = 'force-dynamic'

export default async function SeoPage() {
    const settings = await getSeoSettings()
    const analyticsSettings = await getAnalyticsSettings()

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-12">
            <ConfigNav />

            <div className="max-w-4xl">
                <h1 className="text-3xl font-bold text-gray-900">SEO & Performance Hub</h1>
                <p className="mt-2 text-gray-600">Manage search engine visibility and track site performance.</p>
            </div>

            {/* Top: Real-time Dashboard */}
            <section className="bg-white p-8 rounded-xl shadow-sm border border-border">
                <h2 className="text-2xl font-bold mb-8 text-gray-900 border-b pb-4">Performance Dashboard</h2>
                <PerformanceDashboard />
            </section>

            <hr className="border-gray-200" />

            <div className="grid lg:grid-cols-2 gap-8">
                {/* SEO Settings */}
                <section className="bg-white p-8 rounded-xl shadow-sm border border-border h-fit">
                    <h2 className="text-xl font-bold mb-6 text-gray-900 border-b pb-4">SEO & Verification</h2>
                    <SeoSettingsForm settings={settings} />
                </section>

                {/* Analytics Configuration */}
                <section className="bg-white p-8 rounded-xl shadow-sm border border-border h-fit">
                    <h2 className="text-xl font-bold mb-6 text-gray-900 border-b pb-4">Analytics Configuration</h2>
                    <div className="mb-6 bg-blue-50 p-4 rounded text-sm text-blue-800">
                        Configure your GA4 and Meta Pixel IDs here to enable tracking and populate the dashboard above.
                    </div>
                    <AnalyticsSettingsForm settings={analyticsSettings} />
                </section>
            </div>
        </div>
    )
}
