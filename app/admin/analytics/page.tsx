import { PerformanceDashboard } from '../settings/performance-dashboard'
import { AnalyticsSettingsForm } from '../settings/analytics-settings-form'
import { getAnalyticsSettings } from '@/app/actions/analytics-actions'
import { SystemNav } from '../system-nav'

export const dynamic = 'force-dynamic'

export default async function AnalyticsPage() {
    const analyticsSettings = await getAnalyticsSettings()

    return (
        <div className="max-w-7xl mx-auto space-y-12 p-8">
            <SystemNav />
            <h1 className="text-3xl font-bold mb-8">Analytics & Performance</h1>

            {/* Top: Real-time Dashboard */}
            <section>
                <PerformanceDashboard />
            </section>

            <hr className="border-gray-200" />

            {/* Bottom: Settings */}
            <section>
                <h2 className="text-2xl font-bold mb-6">Configuration</h2>
                <div className="mb-6 bg-blue-50 p-4 rounded text-sm text-blue-800">
                    Configure your GA4 and Meta Pixel IDs here to enable tracking and populate the dashboard above.
                </div>
                <div className="p-8 pb-0 space-y-8">
                    <AnalyticsSettingsForm settings={analyticsSettings} />
                </div>
            </section>
        </div>
    )
}
