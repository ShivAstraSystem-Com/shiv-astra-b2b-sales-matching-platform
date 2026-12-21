import { cookies, headers } from 'next/headers';
import { SignJWT, jwtVerify } from 'jose';
import { getJwtSecretBytes } from './jwt-secret';
import { isDemoMode } from './demo-mode';
import { prisma } from './prisma';

export type AdminRole = 'ADMIN' | 'SUPER_ADMIN';

export interface AdminSession {
    userId: string;
    email: string;
    name: string;
    role: AdminRole;
    authSource: 'session_cookie' | 'cloudflare_access';
}

export interface ActorSession {
    userId: string;
    role: 'SUPER_ADMIN' | 'ADMIN' | 'TEAM';
    name: string;
    email?: string;
    allowedModules?: string[];
}

export const ADMIN_COOKIE_NAME = 'ADMIN_SESSION';
export const TEAM_COOKIE_NAME = 'TEAM_SESSION';

function parseEmailSet(envVar?: string): Set<string> {
    if (!envVar) return new Set();
    return new Set(
        envVar
            .split(',')
            .map((e) => e.trim().toLowerCase())
            .filter(Boolean)
    );
}

export async function createAdminSessionToken(payload: {
    userId: string;
    email: string;
    name: string;
    role: AdminRole;
}): Promise<string> {
    return await new SignJWT(payload)
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('8h')
        .sign(getJwtSecretBytes());
}

export async function verifyAdminSessionToken(token: string): Promise<AdminSession | null> {
    try {
        const { payload } = await jwtVerify(token, getJwtSecretBytes(), {
            algorithms: ['HS256'],
        });
        const role = payload.role === 'SUPER_ADMIN' ? 'SUPER_ADMIN' : payload.role === 'ADMIN' ? 'ADMIN' : null;
        if (!role || typeof payload.userId !== 'string' || typeof payload.email !== 'string') {
            return null;
        }
        return {
            userId: payload.userId,
            email: payload.email,
            name: typeof payload.name === 'string' ? payload.name : payload.email,
            role,
            authSource: 'session_cookie',
        };
    } catch {
        return null;
    }
}

export async function getAdminSession(): Promise<AdminSession | null> {
    // 1. Check signed ADMIN_SESSION cookie first
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
        if (token) {
            const verified = await verifyAdminSessionToken(token);
            if (verified) return verified;
        }
    } catch {
        // Ignore if headers/cookies unavailable
    }

    // 2. Production Cloudflare Zero Trust header mode (ONLY when explicitly enabled)
    if (process.env.TRUST_CLOUDFLARE_ACCESS === 'true' && !isDemoMode()) {
        try {
            const headerList = await headers();
            const rawEmail =
                headerList.get('cf-access-authenticated-user-email') ||
                headerList.get('x-admin-email');
            const email = rawEmail?.trim().toLowerCase();
            if (!email) return null;

            const masterEmails = parseEmailSet(process.env.MASTER_ADMIN_EMAILS);
            const adminEmails = parseEmailSet(process.env.ADMIN_EMAILS);

            let role: AdminRole | null = null;
            if (masterEmails.has(email)) role = 'SUPER_ADMIN';
            else if (adminEmails.has(email)) role = 'ADMIN';

            if (!role) return null;

            return {
                userId: `cf:${email}`,
                email,
                name: email.split('@')[0],
                role,
                authSource: 'cloudflare_access',
            };
        } catch {
            return null;
        }
    }

    return null;
}

export async function getVerifiedTeamActor(): Promise<ActorSession | null> {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get(TEAM_COOKIE_NAME)?.value;
        if (!token) return null;

        const { payload } = await jwtVerify(token, getJwtSecretBytes(), {
            algorithms: ['HS256'],
        });
        if (typeof payload.userId !== 'string') return null;

        // Re-verify active status and current permissions from DB
        const user = await prisma.teamUser.findUnique({
            where: { id: payload.userId },
            include: { permissions: true },
        });
        if (!user || !user.isActive) return null;

        return {
            userId: user.id,
            role: 'TEAM',
            name: user.name,
            allowedModules: user.permissions.map((p) => p.moduleKey),
        };
    } catch {
        return null;
    }
}

export async function requireAdmin(options?: { masterOnly?: boolean }): Promise<AdminSession> {
    const session = await getAdminSession();
    if (!session) {
        throw new Error('Unauthorized: Admin authentication required.');
    }
    if (options?.masterOnly && session.role !== 'SUPER_ADMIN') {
        throw new Error('Forbidden: Master Admin (SUPER_ADMIN) role required.');
    }
    return session;
}

export async function requireAdminOrTeam(moduleKey: string): Promise<ActorSession> {
    const adminSession = await getAdminSession();
    if (adminSession) {
        return {
            userId: adminSession.userId,
            role: adminSession.role,
            name: adminSession.name,
            email: adminSession.email,
        };
    }

    const teamActor = await getVerifiedTeamActor();
    if (teamActor && teamActor.allowedModules?.includes(moduleKey)) {
        return teamActor;
    }

    throw new Error(`Forbidden: Requires Admin access or Team permission "${moduleKey}".`);
}

export async function isAuthorizedRequest(options?: {
    masterOnly?: boolean;
    allowTeamModule?: string;
}): Promise<ActorSession | null> {
    const adminSession = await getAdminSession();
    if (adminSession) {
        if (options?.masterOnly && adminSession.role !== 'SUPER_ADMIN') return null;
        return {
            userId: adminSession.userId,
            role: adminSession.role,
            name: adminSession.name,
            email: adminSession.email,
        };
    }

    if (options?.allowTeamModule) {
        const teamActor = await getVerifiedTeamActor();
        if (teamActor && teamActor.allowedModules?.includes(options.allowTeamModule)) {
            return teamActor;
        }
    }

    return null;
}
