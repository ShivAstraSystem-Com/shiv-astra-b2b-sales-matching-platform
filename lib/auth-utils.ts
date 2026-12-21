import bcrypt from 'bcrypt';
import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { getJwtSecretBytes } from './jwt-secret';

export async function hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
}

export async function encrypt(payload: Record<string, unknown>) {
    return await new SignJWT(payload)
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('8h')
        .sign(getJwtSecretBytes());
}

export async function decrypt(input: string): Promise<Record<string, any> | null> {
    try {
        const { payload } = await jwtVerify(input, getJwtSecretBytes(), {
            algorithms: ['HS256'],
        });
        return payload;
    } catch {
        return null;
    }
}

export async function createTeamSession(userId: string, username: string, allowedModules: string[] = []) {
    const session = await encrypt({ userId, username, allowedModules });

    const cookieStore = await cookies();
    cookieStore.set('TEAM_SESSION', session, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 8 * 60 * 60,
    });
}

export async function getTeamSession() {
    const cookieStore = await cookies();
    const session = cookieStore.get('TEAM_SESSION')?.value;
    if (!session) return null;
    return await decrypt(session);
}

export async function deleteTeamSession() {
    const cookieStore = await cookies();
    cookieStore.delete('TEAM_SESSION');
}
