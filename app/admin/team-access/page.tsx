import { prisma } from '@/lib/prisma';
import { TeamAccessUI } from '@/components/admin/team-access-ui';

export const dynamic = 'force-dynamic';

export default async function TeamAccessPage() {
    const teamUsers = await prisma.teamUser.findMany({
        include: {
            permissions: true
        },
        orderBy: {
            createdAt: 'desc'
        }
    });

    return (
        <div className="p-8">
            <TeamAccessUI teamUsers={teamUsers} />
        </div>
    );
}
