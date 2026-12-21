import { getTeamSession } from '@/lib/auth-utils';
import { FormsModule } from '@/components/modules/FormsModule';

export const dynamic = 'force-dynamic'

export default async function TeamFormsPage() {
    const session = await getTeamSession();
    if (!session?.allowedModules?.includes('forms_manager')) {
        return <div className="p-8 text-red-600 font-bold">Access Denied</div>;
    }

    return <FormsModule />;
}
