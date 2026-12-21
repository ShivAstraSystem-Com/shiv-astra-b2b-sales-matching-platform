import { getTeamSession } from '@/lib/auth-utils';
import { redirect } from 'next/navigation';
import { TeamSidebar } from '../team-sidebar';

export default async function TeamLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await getTeamSession();

    if (!session) {
        // Redundancy check if middleware missed it
        redirect('/team/login');
    }

    return (
        <div className="flex h-screen bg-gray-100 text-gray-900">
            <TeamSidebar
                allowedModules={session.allowedModules || []}
                userName={session.username}
            />

            <main className="flex-1 overflow-y-auto p-8">
                {children}
            </main>
        </div>
    )
}
