import { prisma } from '@/lib/prisma';
import { isExternalIntegrationsDisabled } from '@/lib/demo-mode';

export type SalesConfigType = {
    submissionId: string;
    eventType: 'sales_form.submitted' | 'sales_form.verified' | 'sales_form.match_shared' | 'sales_form.no_match';
};

export async function triggerSalesWebhook(config: SalesConfigType) {
    const { submissionId, eventType } = config;

    if (isExternalIntegrationsDisabled()) {
        console.log(`[DEMO] Skipping outbound sales webhook ${eventType} for ${submissionId}`);
        return { skipped: true, reason: 'External integrations disabled in Demo Mode' };
    }

    console.log(`[Webhook] Triggering ${eventType} for ${submissionId}`);

    try {
        const baseUrl = process.env.N8N_BASE_URL;
        if (!baseUrl) {
            console.warn('[Webhook] Skipped: process.env.N8N_BASE_URL is not set.');
            return { skipped: true, reason: 'Missing N8N_BASE_URL' };
        }

        // 1. Get Integration Settings
        let settings = null;
        try {
            settings = await prisma.integrationSettings.findUnique({ where: { id: 'integrations' } });
        } catch (e) {
            console.warn("Could not fetch integration settings from DB", e);
        }

        // Check if enabled (assume enabled if settings missing but env var present, or respect settings)
        if (settings && (!settings.n8nEnabled || !settings.sendSalesToN8n)) {
            console.log('[Webhook] Skipped: n8n not enabled or sales export disabled in DB.');
            return { skipped: true };
        }

        const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
        const url = `${cleanBaseUrl}/sales`;

        // 2. Get Submission Data
        const submission = await prisma.salesFormSubmission.findUnique({ where: { id: submissionId } });
        if (!submission) {
            console.error('[Webhook] Submission not found');
            return { error: 'Submission not found' };
        }

        // 3. Prepare Payload
        const payload = {
            event: eventType,
            submissionId: submission.id,
            status: submission.status,
            createdAt: submission.createdAt,
            businessName: submission.businessName,
            city: submission.city,
            whatsapp: submission.whatsapp,
            email: submission.email,
            formData: submission.formDataJson,
            matchData: submission.matchDataJson
        };

        const secret = settings?.n8nSecretToken || '';

        console.log(`[Webhook] Sending to ${url}...`);

        let success = false;
        let finalStatus = 0;
        let responseBody = '';
        let errorMsg = '';

        for (let attempt = 1; attempt <= 3; attempt++) {
            try {
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), 10000);

                const response = await fetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-N8N-SECRET': secret
                    },
                    body: JSON.stringify(payload),
                    signal: controller.signal
                });

                clearTimeout(timeoutId);

                finalStatus = response.status;
                responseBody = await response.text().catch(() => '');

                if (response.ok) {
                    success = true;
                    errorMsg = '';
                    break;
                } else {
                    errorMsg = `HTTP ${response.status}: ${responseBody}`;
                }
            } catch (err: any) {
                errorMsg = err.name === 'AbortError' ? 'Request timed out after 10s' : String(err);
            }

            if (attempt < 3 && !success) await new Promise(r => setTimeout(r, 1000));
        }

        // 5. Log Result
        try {
            await (prisma as any).salesFormWebhookLog.create({
                data: {
                    submissionId,
                    eventType,
                    status: success ? 'SENT' : 'FAILED',
                    responseCode: finalStatus,
                    responseBodySnippet: responseBody // Full response
                }
            });
        } catch (logParams) {
            console.error('Failed to log webhook event in sales log:', logParams);
        }

        console.log(`[Webhook] Result: ${success ? 'SENT' : 'FAILED'} (${finalStatus})`);
        return { success, status: finalStatus, error: errorMsg };

    } catch (error: any) {
        console.error('[Webhook] General Error:', error);

        // Best effort failure log
        try {
            await (prisma as any).salesFormWebhookLog.create({
                data: {
                    submissionId,
                    eventType,
                    status: 'FAILED',
                    responseCode: 0,
                    responseBodySnippet: error.message || 'Unknown Error'
                }
            });
        } catch (logParams) {
            console.error('Failed to log webhook error:', logParams);
        }

        return { success: false, error: error.message };
    }
}
