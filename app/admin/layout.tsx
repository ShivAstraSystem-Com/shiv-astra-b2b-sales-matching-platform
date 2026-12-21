import { Metadata } from 'next';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { AdminSidebar } from './admin-sidebar';
import { getAdminSession } from '@/lib/admin-auth';
import { isDemoMode } from '@/lib/demo-mode';

export const metadata: Metadata = {
    title: {
        template: '%s | Admin Portal',
        default: 'Admin Portal',
    },
};

export const dynamic = 'force-dynamic';

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const headerList = await headers();
    const pathname = headerList.get('x-pathname') || '';

    // Allow unauthenticated rendering of the login screen
    if (pathname === '/admin/login') {
        return <>{children}</>;
    }

    const session = await getAdminSession();
    if (!session) {
        redirect('/admin/login');
    }

    return (
        <div className="flex h-screen bg-gray-100 text-gray-900">
            <AdminSidebar
                role={session.role}
                userName={session.name}
                userEmail={session.email}
                demoMode={isDemoMode()}
            />

            <main className="flex-1 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}
