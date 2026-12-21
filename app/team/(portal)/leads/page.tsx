import { getTeamSession } from '@/lib/auth-utils';
import { LeadsModule } from '@/components/modules/LeadsModule';

export const dynamic = 'force-dynamic'

export default async function TeamLeadsPage() {
    const session = await getTeamSession();
    if (!session?.allowedModules?.includes('leads')) {
        return <div className="p-8 text-red-600 font-bold">Access Denied</div>;
    }

    return <LeadsModule />;
}
