import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';
import { getJwtSecretBytes } from './lib/jwt-secret';

const ADMIN_COOKIE_NAME = 'ADMIN_SESSION';
const TEAM_COOKIE_NAME = 'TEAM_SESSION';

const TEAM_MODULES = [
    { key: 'sales_match', route: '/team/sales-match' },
    { key: 'forms_manager', route: '/team/forms' },
    { key: 'leads', route: '/team/leads' },
    { key: 'email_logs', route: '/team/email-logs' },
    { key: 'whatsapp', route: '/team/whatsapp' },
];

const MASTER_ADMIN_ONLY_ROUTES = [
    '/admin/settings',
    '/admin/business',
    '/admin/team-access',
    '/admin/integrations',
    '/admin/payment',
    '/admin/seo',
    '/admin/backups',
    '/admin/agents',
    '/admin/system-logs',
    '/admin/notifications',
];

const BLOCKED_PATHS = [
    '/test',
    '/temp',
    '/draft',
    '/preview',
    '/builder-preview',
];

function parseEmailSet(envVar?: string): Set<string> {
    if (!envVar) return new Set();
    return new Set(
        envVar
            .split(',')
            .map((e) => e.trim().toLowerCase())
            .filter(Boolean)
    );
}

async function resolveAdminRoleFromRequest(request: NextRequest): Promise<'ADMIN' | 'SUPER_ADMIN' | null> {
    // 1. Signed ADMIN_SESSION cookie
    const adminCookie = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
    if (adminCookie) {
        try {
            const { payload } = await jwtVerify(adminCookie, getJwtSecretBytes(), {
                algorithms: ['HS256'],
            });
            if (payload.role === 'SUPER_ADMIN') return 'SUPER_ADMIN';
            if (payload.role === 'ADMIN') return 'ADMIN';
        } catch {
            // Invalid/expired cookie
        }
    }

    // 2. Explicit Cloudflare Zero Trust header verification (production only)
    const isDemo = process.env.DEMO_MODE === 'true' && process.env.NODE_ENV !== 'production';
    if (process.env.TRUST_CLOUDFLARE_ACCESS === 'true' && !isDemo) {
        const email = (
            request.headers.get('cf-access-authenticated-user-email') ||
            request.headers.get('x-admin-email') ||
            ''
        )
            .trim()
            .toLowerCase();
        if (email) {
            if (parseEmailSet(process.env.MASTER_ADMIN_EMAILS).has(email)) return 'SUPER_ADMIN';
            if (parseEmailSet(process.env.ADMIN_EMAILS).has(email)) return 'ADMIN';
        }
    }

    return null;
}

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // 1. BLOCKED / PREVIEW / DEBUG PATHS
    if (BLOCKED_PATHS.some((p) => pathname === p || pathname.startsWith(p + '/'))) {
        return new NextResponse('Not Found', { status: 404 });
    }

    // Forward pathname for server layouts
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-pathname', pathname);

    // 2. ADMIN API PROTECTION (/api/admin/*)
    if (pathname.startsWith('/api/admin')) {
        const role = await resolveAdminRoleFromRequest(request);
        if (!role) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
        if (role !== 'SUPER_ADMIN') {
            return NextResponse.json({ error: 'Forbidden: Master Admin role required.' }, { status: 403 });
        }
        return NextResponse.next({ request: { headers: requestHeaders } });
    }

    // 3. ADMIN PORTAL PROTECTION (/admin/*)
    if (pathname.startsWith('/admin')) {
        if (pathname === '/admin/login') {
            return NextResponse.next({ request: { headers: requestHeaders } });
        }

        const teamCookie = request.cookies.get(TEAM_COOKIE_NAME)?.value;
        const role = await resolveAdminRoleFromRequest(request);

        if (!role) {
            if (teamCookie) {
                return NextResponse.redirect(new URL('/team', request.url));
            }
            return NextResponse.redirect(new URL('/admin/login', request.url));
        }

        if (pathname === '/admin') {
            const target = role === 'SUPER_ADMIN' ? '/admin/settings' : '/admin/sales-forms';
            return NextResponse.redirect(new URL(target, request.url));
        }

        const requiresMaster = MASTER_ADMIN_ONLY_ROUTES.some(
            (r) => pathname === r || pathname.startsWith(r + '/')
        );
        if (requiresMaster && role !== 'SUPER_ADMIN') {
            return new NextResponse('Forbidden: Master Admin (SUPER_ADMIN) role required.', {
                status: 403,
            });
        }

        return NextResponse.next({ request: { headers: requestHeaders } });
    }

    // 4. TEAM PORTAL & TEAM API PROTECTION (/team/*, /api/team/*)
    if (pathname.startsWith('/team') || pathname.startsWith('/api/team')) {
        if (pathname === '/team/login') {
            return NextResponse.next({ request: { headers: requestHeaders } });
        }

        const teamSession = request.cookies.get(TEAM_COOKIE_NAME)?.value;
        if (!teamSession) {
            if (pathname.startsWith('/api/')) {
                return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
            }
            return NextResponse.redirect(new URL('/team/login', request.url));
        }

        try {
            const { payload } = await jwtVerify(teamSession, getJwtSecretBytes(), {
                algorithms: ['HS256'],
            });

            const allowedModules = (payload.allowedModules as string[]) || [];

            if (pathname === '/team') {
                return NextResponse.next({ request: { headers: requestHeaders } });
            }

            const requestedModule = TEAM_MODULES.find((m) => pathname.startsWith(m.route));
            if (requestedModule && !allowedModules.includes(requestedModule.key)) {
                return new NextResponse('Forbidden: You do not have access to this module.', {
                    status: 403,
                });
            }

            return NextResponse.next({ request: { headers: requestHeaders } });
        } catch {
            if (pathname.startsWith('/api/')) {
                return NextResponse.json({ error: 'Invalid session' }, { status: 401 });
            }
            return NextResponse.redirect(new URL('/team/login', request.url));
        }
    }

    return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
    matcher: [
        '/admin/:path*',
        '/team/:path*',
        '/api/admin/:path*',
        '/api/team/:path*',
        '/test/:path*',
        '/temp/:path*',
        '/draft/:path*',
        '/preview/:path*',
        '/builder-preview/:path*',
    ],
};
