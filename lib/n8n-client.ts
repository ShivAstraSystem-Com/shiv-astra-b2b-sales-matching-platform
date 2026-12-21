import { prisma } from "@/lib/prisma"
import { logSystemEvent } from "@/lib/logger"
import { isExternalIntegrationsDisabled } from "@/lib/demo-mode"

interface N8nPayload {
    [key: string]: any
}

// No module-level fatal error. Gracefully handle within function.

export async function sendToN8n(event: string, payload: N8nPayload, moduleName: string = 'general') {
    if (isExternalIntegrationsDisabled()) {
        return { skipped: true, reason: 'External integrations disabled in Demo Mode' }
    }
    const baseUrl = process.env.N8N_BASE_URL;
    const traceId = crypto.randomUUID()

    try {
        if (!baseUrl) {
            console.warn("WARNING: process.env.N8N_BASE_URL is not set. Skipping webhook.");
            return { skipped: true, reason: 'Missing N8N_BASE_URL' }
        }

        // Fetch Settings for Secret Token and enabled status
        let settings = null;
        try {
            settings = await prisma.integrationSettings.findUnique({
                where: { id: 'integrations' }
            })
        } catch (e) {
            console.warn("Could not fetch integration settings from DB", e);
        }

        if (settings && !settings.n8nEnabled) {
            return { skipped: true, reason: 'Disabled in DB Settings' }
        }

        let cleanBaseUrl = baseUrl;
        if (cleanBaseUrl.endsWith('/')) cleanBaseUrl = cleanBaseUrl.slice(0, -1);

        // Determine dynamic path
        let path = '';
        const evLower = event.toLowerCase();
        const modLower = moduleName.toLowerCase();

        if (evLower.includes('contact') || modLower.includes('contact')) {
            path = '/contact';
        } else if (evLower.includes('sales') || evLower.includes('form') || modLower.includes('form') || modLower.includes('sales')) {
            path = '/sales';
        } else {
            // Default fallback or matching module name if explicit
            path = `/${moduleName}`;
        }

        const url = `${cleanBaseUrl}${path}`;

        // Prepare Body
        const body = JSON.stringify({
            event,
            event_version: "1.0",
            occurred_at: new Date().toISOString(),
            source: "shivastra_website",
            environment: process.env.NODE_ENV || 'production',
            trace_id: traceId,
            data: payload
        })

        // Send with Retry
        let success = false
        let finalStatus = 0
        let responseBody = ''
        let errorMsg = ''

        for (let attempt = 1; attempt <= 3; attempt++) {
            try {
                const controller = new AbortController()
                const timeoutId = setTimeout(() => controller.abort(), 10000)

                const res = await fetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-N8N-SECRET': settings?.n8nSecretToken || '',
                        'User-Agent': 'ShivAstra-Web/1.0'
                    },
                    body,
                    signal: controller.signal
                })
                clearTimeout(timeoutId)

                finalStatus = res.status
                responseBody = await res.text().catch(() => '')

                if (res.ok) {
                    success = true
                    errorMsg = ''
                    break
                } else {
                    errorMsg = `HTTP ${res.status}: ${responseBody}` // Full response
                }
            } catch (err: any) {
                errorMsg = err.name === 'AbortError' ? 'Request timed out after 10s' : String(err)
            }
            if (attempt < 3 && !success) await new Promise(r => setTimeout(r, 1000)) // 1 second delay
        }

        // DB Logging
        try {
            await prisma.webhookLog.create({
                data: {
                    module: moduleName,
                    event,
                    url,
                    method: 'POST',
                    status: success ? 'SUCCESS' : 'FAILED',
                    statusCode: finalStatus,
                    requestBody: JSON.stringify(payload).slice(0, 500),
                    responseBody: responseBody, // Full response
                    error: errorMsg,
                    traceId
                }
            })
        } catch (logErr) {
            console.error("Failed to write to WebhookLog", logErr)
        }

        if (!success) {
            console.error(`[N8N] Failed: ${errorMsg}`)
            await logSystemEvent({
                level: 'ERROR',
                category: 'SYSTEM',
                message: `n8n Webhook Failed: ${event}`,
                details: { error: errorMsg, url }
            })
        }

        return { success, error: errorMsg }

    } catch (error) {
        console.error("n8n Dispatch Error:", error)
        return { success: false, error: String(error) }
    }
}
