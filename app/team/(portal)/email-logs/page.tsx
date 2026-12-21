import { getTeamSession } from '@/lib/auth-utils';
import { EmailLogsModule } from '@/components/modules/EmailLogsModule';

export const dynamic = 'force-dynamic';

export default async function TeamEmailLogsPage() {
    const session = await getTeamSession();
    if (!session?.allowedModules?.includes('email_logs')) {
        return <div className="p-8 text-red-600 font-bold">Access Denied</div>;
    }

    return (
        <div className="p-8 max-w-7xl mx-auto h-full flex flex-col">
            <EmailLogsModule />
        </div>
    );
}
