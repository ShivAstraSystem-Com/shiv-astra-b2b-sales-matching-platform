'use server';

import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';
import { comparePassword } from '@/lib/auth-utils';
import { ADMIN_COOKIE_NAME, createAdminSessionToken, getAdminSession } from '@/lib/admin-auth';
import { isDemoMode } from '@/lib/demo-mode';

export async function adminLogin(formData: FormData) {
    // Reject demo/password admin login in production unless a full production IdP flow is implemented.
    if (process.env.NODE_ENV === 'production') {
        return {
            error: 'Local password admin login is disabled in production. Configure Cloudflare Access or an external IdP.',
        };
    }

    if (!isDemoMode()) {
        return {
            error: 'Local Admin login requires DEMO_MODE=true in a non-production environment.',
        };
    }

    const email = String(formData.get('email') || '').trim().toLowerCase();
    const password = String(formData.get('password') || '');

    if (!email || !password) {
        return { error: 'Email and password are required.' };
    }

    try {
        const user = await prisma.user.findUnique({ where: { email } });

        if (!user || !user.isActive || !user.passwordHash) {
            return { error: 'Invalid credentials or inactive account.' };
        }

        const valid = await comparePassword(password, user.passwordHash);
        if (!valid) {
            return { error: 'Invalid credentials.' };
        }

        const role = user.role === 'SUPER_ADMIN' ? 'SUPER_ADMIN' : 'ADMIN';
        const token = await createAdminSessionToken({
            userId: user.id,
            email: user.email,
            name: user.name || user.email,
            role,
        });

        const cookieStore = await cookies();
        // Clear any team session to avoid mixed privileges
        cookieStore.delete('TEAM_SESSION');
        cookieStore.set(ADMIN_COOKIE_NAME, token, {
            httpOnly: true,
            secure: false, // Only reachable when NODE_ENV !== 'production'
            sameSite: 'lax',
            path: '/',
            maxAge: 8 * 60 * 60,
        });

        await prisma.systemLog.create({
            data: {
                level: 'INFO',
                category: 'AUTH',
                message: `Admin login (${role}): ${user.email}`,
                details: { userId: user.id, role, demoMode: true },
            },
        });

        return { success: true, role };
    } catch (error) {
        console.error('Admin login error:', error);
        return { error: 'Authentication failed. Check server logs.' };
    }
}

export async function adminLogout() {
    const session = await getAdminSession();
    const cookieStore = await cookies();
    cookieStore.delete(ADMIN_COOKIE_NAME);

    if (session) {
        try {
            await prisma.systemLog.create({
                data: {
                    level: 'INFO',
                    category: 'AUTH',
                    message: `Admin logout: ${session.email}`,
                    details: { userId: session.userId, role: session.role },
                },
            });
        } catch {
            // Best-effort log
        }
    }
}
