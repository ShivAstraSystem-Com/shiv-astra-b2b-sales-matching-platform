/**
 * Central Demo Mode & Environment Safety Guards.
 *
 * Non-negotiable rules:
 * 1. Demo authentication and demo seeding are strictly refused when NODE_ENV === 'production'.
 * 2. Demo seeding only permits localhost / local Docker demo PostgreSQL hostnames.
 * 3. External paid APIs, outbound emails, payments, backups, and git publishing are blocked in Demo Mode.
 */

const ALLOWED_LOCAL_DB_HOSTS = new Set([
    'localhost',
    '127.0.0.1',
    '::1',
    'demo-db',
    'demo-postgres',
    'postgres',
    'shivastra-demo-db',
]);

export function isProductionEnv(): boolean {
    return process.env.NODE_ENV === 'production';
}

export function isDemoMode(): boolean {
    return process.env.DEMO_MODE === 'true' && process.env.NODE_ENV !== 'production';
}

export function isExternalIntegrationsDisabled(): boolean {
    return isDemoMode() || process.env.DISABLE_EXTERNAL_INTEGRATIONS === 'true';
}

export function assertDemoModeAllowed(): void {
    if (process.env.NODE_ENV === 'production') {
        throw new Error('DEMO_MODE is strictly forbidden when NODE_ENV is "production".');
    }
    if (process.env.DEMO_MODE !== 'true') {
        throw new Error('DEMO_MODE must be explicitly set to "true" to run this demo operation.');
    }
}

export function assertSafeDemoDatabaseUrl(databaseUrl?: string): void {
    const raw = databaseUrl || process.env.DATABASE_URL;
    if (!raw) {
        throw new Error('DATABASE_URL is not set.');
    }

    let parsed: URL;
    try {
        parsed = new URL(raw);
    } catch {
        throw new Error('DATABASE_URL is not a valid URL.');
    }

    const host = parsed.hostname.toLowerCase();
    if (!ALLOWED_LOCAL_DB_HOSTS.has(host)) {
        throw new Error(
            `Refusing to run demo operation against non-local database host "${host}". ` +
            `Allowed hosts: ${Array.from(ALLOWED_LOCAL_DB_HOSTS).join(', ')}.`
        );
    }

    const dbName = parsed.pathname.replace(/^\//, '').toLowerCase();
    if (!dbName.includes('demo') && !dbName.includes('test')) {
        throw new Error(
            `Refusing to run demo seeding against database "${dbName}". ` +
            `Database name must include "demo" or "test" to prevent accidental writes.`
        );
    }
}
