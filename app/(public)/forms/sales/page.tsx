export const dynamic = 'force-dynamic'

import { SalesFormMultiStep } from '@/components/sections/forms/sales-form-section';
import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export const metadata: Metadata = {
    title: 'Sales Match Form | ShivAstra',
    description: 'Submit your requirements for manual matching and verification.',
};

export default async function SalesFormPage() {
    const settings = await prisma.integrationSettings.findUnique({
        where: { id: 'integrations' }
    });

    return (
        <SalesFormMultiStep
            turnstileSiteKey={settings?.turnstileSiteKey || ''}
            turnstileEnabled={settings?.turnstileEnabled || false}
        />
    );
}
