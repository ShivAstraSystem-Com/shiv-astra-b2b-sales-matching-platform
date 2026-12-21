import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export default async function SalesAdminPage() {
    const session = await getAdminSession();

    if (!session) {
        redirect('/admin/login');
    }

    return (
        <div className="p-8 space-y-4">
            <h1 className="text-2xl font-bold text-slate-900">Sales Dashboard</h1>
            <p className="text-gray-700">
                Signed in as: <span className="font-semibold">{session.email}</span> ({session.role})
            </p>
            <p className="text-gray-500">
                Use the Sales Matches module in the sidebar to inspect B2B demand/supply submissions, review matches, and manage leads.
            </p>
        </div>
    );
}
