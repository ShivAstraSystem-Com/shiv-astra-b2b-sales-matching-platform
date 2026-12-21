import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

function read(rel) {
    return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

function walkFiles(dir, skip = new Set(['node_modules', '.next', '.git', 'generated'])) {
    const results = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (skip.has(entry.name)) continue;
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            results.push(...walkFiles(full, skip));
        } else {
            results.push(full);
        }
    }
    return results;
}

test('lib/jwt-secret.ts has no hardcoded fallback secret', () => {
    const src = read('lib/jwt-secret.ts');
    assert.ok(!src.includes('shiv-astra-team-secret'), 'Must not contain legacy hardcoded secret');
    assert.ok(src.includes('length < 32'), 'Must enforce minimum 32-char JWT_SECRET');
});

test('lib/demo-mode.ts forbids production DEMO_MODE and remote DBs', () => {
    const src = read('lib/demo-mode.ts');
    assert.ok(src.includes("process.env.NODE_ENV !== 'production'"), 'isDemoMode must exclude production');
    assert.ok(src.includes('ALLOWED_LOCAL_DB_HOSTS'), 'Must restrict demo seeding to local DB hosts');
    assert.ok(src.includes("dbName.includes('demo')"), 'Must require demo/test in database name');
});

test('middleware.ts covers admin, team, api/admin, api/team, and preview paths', () => {
    const src = read('middleware.ts');
    assert.ok(src.includes("'/admin/:path*'"));
    assert.ok(src.includes("'/team/:path*'"));
    assert.ok(src.includes("'/api/admin/:path*'"));
    assert.ok(src.includes("'/api/team/:path*'"));
    assert.ok(src.includes("'/preview/:path*'"));
    assert.ok(src.includes('MASTER_ADMIN_ONLY_ROUTES'));
    assert.ok(src.includes("key: 'whatsapp'"));
});

test('sales-match-actions.ts never defaults unauthenticated actor to SUPER_ADMIN', () => {
    const src = read('app/actions/sales-match-actions.ts');
    assert.ok(!src.includes("role: 'SUPER_ADMIN', name: 'Super Admin'"));
    assert.ok(src.includes("requireAdminOrTeam('sales_match')"));
});

test('backup-manager.ts and git-manager.ts use execFile instead of shell exec', () => {
    for (const rel of ['lib/backup-manager.ts', 'lib/git-manager.ts']) {
        const src = read(rel);
        assert.ok(src.includes('execFile'), `${rel} must use execFile`);
        assert.ok(!src.includes('execAsync('), `${rel} must not use shell execAsync`);
        assert.ok(src.includes('isDemoMode()'), `${rel} must guard destructive ops in Demo Mode`);
    }
});

test('blog detail page does not enable rehypeRaw (stored XSS mitigation)', () => {
    const src = read('app/(public)/blog/[slug]/page.tsx');
    assert.ok(!src.includes('rehypeRaw'), 'rehypeRaw must be removed to mitigate stored XSS');
});

test('webhooks require timing-safe secret verification', () => {
    for (const rel of ['app/api/webhooks/n8n/route.ts', 'app/api/webhooks/elevenlabs/route.ts']) {
        const src = read(rel);
        assert.ok(src.includes('timingSafeEqual'), `${rel} must use crypto.timingSafeEqual`);
    }
});

test('contact.ts enforces Turnstile unconditionally when enabled', () => {
    const src = read('app/actions/contact.ts');
    assert.ok(!src.includes('if (data.turnstileToken)'), 'Must not bypass Turnstile when token omitted');
    assert.ok(src.includes('verifyTurnstileToken(data.turnstileToken)'));
});

test('admin-sidebar.tsx does not rely on localStorage mock_admin_role', () => {
    const src = read('app/admin/admin-sidebar.tsx');
    assert.ok(!src.includes('mock_admin_role'));
});

test('no known legacy personal emails or phone numbers remain in source files', () => {
    const forbidden = [
        'ashishbansal0089@gmail.com',
        'gemofyan@gmail.com',
        '9286716302',
        'shiv-astra-team-secret-12345',
        'Prahlad Nagar',
    ];
    const files = [
        ...walkFiles(path.join(ROOT, 'app')),
        ...walkFiles(path.join(ROOT, 'components')),
        ...walkFiles(path.join(ROOT, 'lib')),
        ...walkFiles(path.join(ROOT, 'prisma')),
    ].filter((f) => /\.(ts|tsx|js|jsx|mjs|prisma|sql)$/.test(f));

    for (const fp of files) {
        const content = fs.readFileSync(fp, 'utf8');
        for (const token of forbidden) {
            assert.ok(!content.includes(token), `Forbidden token "${token}" found in ${path.relative(ROOT, fp)}`);
        }
    }
});

test('seed-demo.ts refuses to run without safety guards', () => {
    const src = read('prisma/seed-demo.ts');
    assert.ok(src.includes('assertDemoModeAllowed()'));
    assert.ok(src.includes('assertSafeDemoDatabaseUrl('));
    assert.ok(src.includes('bcrypt.hash('));
});
