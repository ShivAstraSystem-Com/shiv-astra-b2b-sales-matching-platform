import { SalesMatchModule } from '@/components/modules/SalesMatchModule';

export const dynamic = 'force-dynamic';

export default async function SalesFormsDashboardPage() {
    return <SalesMatchModule basePath="/admin/sales-forms" />;
}
