'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { prisma } from '@/lib/prisma'

export async function testTurnstileConfig() {
    await requireAdmin({ masterOnly: true });
    try {
        const settings = await prisma.integrationSettings.findUnique({
            where: { id: 'integrations' }
        })

        if (!settings?.turnstileEnabled) {
            return { skipped: true, reason: 'Turnstile disabled' }
        }

        if (!settings.turnstileSiteKey || !settings.turnstileSecretKey) {
            return { success: false, error: 'Missing Keys' }
        }

        // We can't really "test" verify without a token, but we can check if keys exist
        // and maybe try a dummy verification to see if we get a "missing token" error instead of "invalid secret"
        // But for now, just confirming configuration existence is good enough for a basic "Test" button that doesn't consume tokens.

        return { success: true, message: 'Configuration looks valid (Pre-flight check only)' }
    } catch (error) {
        return { success: false, error: 'Test failed' }
    }
}
