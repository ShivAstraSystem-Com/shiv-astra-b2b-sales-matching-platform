import { prisma } from '@/lib/prisma';
import { isDemoMode } from '@/lib/demo-mode';

export async function verifyTurnstileToken(
    token?: string | null
): Promise<{ success: boolean; error?: string }> {
    try {
        if (isDemoMode()) {
            return { success: true };
        }

        const settings = await prisma.integrationSettings.findUnique({
            where: { id: 'integrations' },
        });

        if (!settings?.turnstileEnabled) {
            return { success: true };
        }

        if (!token) {
            return { success: false, error: 'Missing CAPTCHA token.' };
        }

        const secretKey = settings.turnstileSecretKey;
        if (!secretKey) {
            console.error('Turnstile is enabled but secret key is not configured — failing closed.');
            return {
                success: false,
                error: 'Security verification is misconfigured. Please contact the administrator.',
            };
        }

        const formData = new FormData();
        formData.append('secret', secretKey);
        formData.append('response', token);

        const result = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
            method: 'POST',
            body: formData,
        });

        const outcome = await result.json();
        if (outcome.success) {
            return { success: true };
        }

        console.error('Turnstile Verification Failed:', outcome['error-codes']);
        return { success: false, error: 'Security check failed. Please refresh the page.' };
    } catch (error) {
        console.error('Turnstile Error:', error);
        return { success: false, error: 'Unable to verify security token.' };
    }
}
