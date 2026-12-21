/**
 * Centralized JWT secret helper compatible with both Edge Middleware and Node runtime.
 * Never falls back to a hardcoded secret in production or development.
 */
export function getJwtSecretBytes(): Uint8Array {
    const secret = process.env.JWT_SECRET;
    if (!secret || secret.trim().length < 32) {
        throw new Error(
            'JWT_SECRET environment variable must be set and at least 32 characters long.'
        );
    }
    return new TextEncoder().encode(secret.trim());
}
