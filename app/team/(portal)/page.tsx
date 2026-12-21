import { getTeamSession } from '@/lib/auth-utils';
import { TEAM_MODULES } from '@/lib/team-registry';
import Link from 'next/link';
import { IndianRupee, ShieldCheck, User, Mail, Layout } from 'lucide-react';

export default async function TeamDashboard() {
    const session = await getTeamSession();
    const allowedModules = session?.allowedModules || [];

    const filteredModules = TEAM_MODULES.filter(m => allowedModules.includes(m.key));

    const moduleIcons: Record<string, any> = {
        sales_match: IndianRupee,
        forms_manager: ShieldCheck,
        leads: User,
        email_logs: Mail,
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Welcome, {session?.username}</h1>
                <p className="text-slate-500 mt-2">Here are your permitted modules.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredModules.map((module) => {
                    const Icon = moduleIcons[module.key] || Layout;
                    return (
                        <Link
                            key={module.key}
                            href={module.route}
                            className="group bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-[var(--matte-blue)] transition-all"
                        >
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-blue-50 transition-colors">
                                    <Icon className="text-slate-600 group-hover:text-[var(--matte-blue)] transition-colors" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900">{module.label}</h3>
                                    <p className="text-xs text-slate-500 mt-1">Access {module.label} manager</p>
                                </div>
                            </div>
                        </Link>
                    )
                })}
            </div>

            {filteredModules.length === 0 && (
                <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 border-dashed">
                    <p className="text-slate-500">You don't have access to any modules yet. Please contact your Super Admin.</p>
                </div>
            )}
        </div>
    );
}
