import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
    const session = await getAdminSession();

    if (!session) {
        redirect('/admin/login');
    }

    if (session.role === 'SUPER_ADMIN') {
        redirect('/admin/settings');
    }

    redirect('/admin/sales-forms');
}
