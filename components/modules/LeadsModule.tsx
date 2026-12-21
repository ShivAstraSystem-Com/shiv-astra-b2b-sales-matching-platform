import { prisma } from '@/lib/prisma'
import { LeadsTable } from '@/components/admin/leads/leads-table'

export async function LeadsModule() {
    const leads = await prisma.lead.findMany({
        orderBy: {
            createdAt: 'desc'
        }
    })

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-8 h-full flex flex-col">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900">Leads Management</h1>
                <p className="text-slate-500 mt-1">Track and manage form submissions from your website.</p>
            </div>

            <div className="bg-white rounded-lg shadow border">
                <LeadsTable leads={leads} />
            </div>
        </div>
    )
}
