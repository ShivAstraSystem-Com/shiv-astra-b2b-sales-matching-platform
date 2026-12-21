
import { Metadata } from 'next'
import { NotificationConfig } from '@/components/admin/notifications/notification-config'
import { NotificationLogs } from '@/components/admin/notifications/notification-logs'
import { SystemNav } from '../system-nav'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
    title: 'Notifications | ShivAstra Admin',
}

export default async function NotificationsPage({
    searchParams,
}: {
    searchParams: Promise<{ tab?: string }>
}) {
    const { tab } = await searchParams;
    const activeTab = tab || 'config';

    return (
        <div className="p-8 max-w-[1600px] mx-auto">
            <SystemNav />
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900">Notifications</h1>
                <p className="text-slate-500 mt-1">Configure email and WhatsApp alerts for system events.</p>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 bg-slate-100 p-1 rounded-lg w-fit mb-8">
                <a
                    href="/admin/notifications?tab=config"
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'config' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-600 hover:bg-slate-200'}`}
                >
                    Configuration
                </a>
                <a
                    href="/admin/notifications?tab=logs"
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'logs' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-600 hover:bg-slate-200'}`}
                >
                    Logs & History
                </a>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 min-h-[600px]">
                {activeTab === 'config' && <NotificationConfig />}
                {activeTab === 'logs' && <NotificationLogs />}
            </div>
        </div>
    )
}
