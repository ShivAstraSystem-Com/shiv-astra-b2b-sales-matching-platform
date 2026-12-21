import { prisma } from '@/lib/prisma';
import { updateEmailTemplate } from '@/app/actions/email-templates';
import { TemplateEditor } from './template-editor';

export const dynamic = 'force-dynamic';

export default async function TemplatesPage() {
    const templates = await prisma.salesFormEmailTemplate.findMany({
        orderBy: { templateKey: 'asc' }
    });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900">Email Templates</h1>
                <div className="text-sm text-slate-500">Manage automated email content</div>
            </div>

            <div className="grid gap-6">
                {templates.map(t => (
                    <TemplateEditor key={t.id} template={t} />
                ))}
            </div>
        </div>
    );
}
