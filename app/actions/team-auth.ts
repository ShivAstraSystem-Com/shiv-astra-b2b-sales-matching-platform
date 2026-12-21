'use server'

import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';
import { comparePassword, encrypt, getTeamSession } from '@/lib/auth-utils';

export async function teamLogin(formData: FormData) {
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;

    if (!username || !password) {
        return { error: 'Please provide both username and password.' };
    }

    try {
        const teamUser = await prisma.teamUser.findUnique({
            where: { username },
            include: { permissions: true }
        });

        if (!teamUser || !teamUser.isActive) {
            return { error: 'Invalid credentials or inactive account.' };
        }

        // Check for manual lockout (5+ attempts)
        if (teamUser.loginAttempts >= 5) {
            return { error: 'Account is locked due to multiple failed attempts. Please contact your Super Admin.' };
        }

        // Check for temporary lockout (3 attempts -> 5 min)
        if (teamUser.lockoutUntil && teamUser.lockoutUntil > new Date()) {
            const minutesLeft = Math.ceil((teamUser.lockoutUntil.getTime() - Date.now()) / 60000);
            return { error: `Too many failed attempts. Please try again in ${minutesLeft} minute(s).` };
        }

        const isPasswordValid = await comparePassword(password, teamUser.passwordHash);

        if (!isPasswordValid) {
            const newAttempts = teamUser.loginAttempts + 1;
            const updateData: { loginAttempts: number; lockoutUntil?: Date } = { loginAttempts: newAttempts };

            if (newAttempts === 3) {
                updateData.lockoutUntil = new Date(Date.now() + 5 * 60 * 1000); // 5 mins
            }

            await prisma.teamUser.update({
                where: { id: teamUser.id },
                data: updateData
            });

            if (newAttempts >= 5) {
                return { error: 'Account is now locked. Please contact your Super Admin.' };
            }
            if (newAttempts >= 3) {
                return { error: 'Too many failed attempts. You are locked out for 5 minutes.' };
            }

            return { error: 'Invalid credentials.' };
        }

        // Get allowed module keys
        const allowedModules = teamUser.permissions.map(p => p.moduleKey);

        // Create session
        const session = await encrypt({
            userId: teamUser.id,
            username: teamUser.name,
            allowedModules
        });

        const cookieStore = await cookies();
        cookieStore.set('TEAM_SESSION', session, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: 8 * 60 * 60 // 8 hours
        });

        // Reset attempts on successful login
        await prisma.teamUser.update({
            where: { id: teamUser.id },
            data: {
                lastLoginAt: new Date(),
                loginAttempts: 0,
                lockoutUntil: null
            }
        });

        // Create audit log for login
        await prisma.teamAuditLog.create({
            data: {
                teamUserId: teamUser.id,
                action: 'LOGIN',
                moduleKey: 'AUTH',
                entityId: teamUser.id,
            }
        });

        return { success: true };
    } catch (e) {
        console.error('Login Action Error:', e);
        return { error: 'An unexpected error occurred. Please try again later.' };
    }
}

export async function teamLogout() {
    const session = await getTeamSession();
    if (session?.userId) {
        await prisma.teamAuditLog.create({
            data: {
                teamUserId: session.userId,
                action: 'LOGOUT',
                moduleKey: 'AUTH',
                entityId: session.userId,
            }
        });
    }

    const cookieStore = await cookies();
    cookieStore.delete('TEAM_SESSION');
}
