/**
 * Lightweight in-memory sliding-window rate limiter.
 * Suitable for single-instance local/demo deployments and baseline protection.
 * For multi-instance production deployments, back this with Redis or an edge WAF.
 */

interface Bucket {
    timestamps: number[];
}

const buckets = new Map<string, Bucket>();

export interface RateLimitResult {
    allowed: boolean;
    remaining: number;
    retryAfterSeconds: number;
}

export function checkRateLimit(
    key: string,
    maxRequests: number,
    windowMs: number
): RateLimitResult {
    const now = Date.now();
    const cutoff = now - windowMs;
    const bucket = buckets.get(key) || { timestamps: [] };
    bucket.timestamps = bucket.timestamps.filter((ts) => ts > cutoff);

    if (bucket.timestamps.length >= maxRequests) {
        const oldest = bucket.timestamps[0] || now;
        const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
        buckets.set(key, bucket);
        return { allowed: false, remaining: 0, retryAfterSeconds };
    }

    bucket.timestamps.push(now);
    buckets.set(key, bucket);

    // Opportunistic cleanup to keep map bounded
    if (buckets.size > 5000) {
        for (const [k, b] of buckets.entries()) {
            const active = b.timestamps.filter((ts) => ts > cutoff);
            if (active.length === 0) {
                buckets.delete(k);
            } else {
                b.timestamps = active;
            }
        }
    }

    return {
        allowed: true,
        remaining: Math.max(0, maxRequests - bucket.timestamps.length),
        retryAfterSeconds: 0,
    };
}

export function getClientIp(req: Request): string {
    const forwarded = req.headers.get('x-forwarded-for');
    if (forwarded) return forwarded.split(',')[0].trim();
    return req.headers.get('x-real-ip') || 'unknown';
}
