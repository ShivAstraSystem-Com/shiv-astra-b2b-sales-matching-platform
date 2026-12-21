import { prisma } from '@/lib/prisma';
import { getTeamSession } from '@/lib/auth-utils';
import { SalesMatchModule } from '@/components/modules/SalesMatchModule';

export const dynamic = 'force-dynamic';

export default async function TeamSalesMatchPage() {
    const session = await getTeamSession();
    if (!session?.allowedModules?.includes('sales_match')) {
        return <div className="p-8 text-red-600 font-bold">Access Denied: You do not have permission for this module.</div>;
    }

    // Create audit log for module access
    await prisma.teamAuditLog.create({
        data: {
            teamUserId: session.userId,
            action: 'VIEW_MODULE',
            moduleKey: 'sales_match',
            entityId: 'DASHBOARD'
        }
    });

    return (
        <div className="p-8 max-w-7xl mx-auto h-full flex flex-col">
            <SalesMatchModule basePath="/team/sales-match" />
        </div>
    );
}
