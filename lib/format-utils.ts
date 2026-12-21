export function formatSystemId(id: string | null | undefined, type: 'SALES' | 'CONTACT' | 'MATCH' | 'USER' = 'SALES'): string {
    if (!id) return '-';

    const suffix = id.slice(-6).toUpperCase();

    switch (type) {
        case 'SALES':
            return `SF-${suffix}`;
        case 'CONTACT':
            return `CF-${suffix}`;
        case 'MATCH':
            return `MT-${suffix}`;
        case 'USER':
            return `USR-${suffix}`;
        default:
            return id;
    }
}

export function formatActorName(actorId: string | null, actorName?: string | null, role?: string | null): string {
    if (!actorId) return 'System';
    if (actorName) return actorName;
    if (actorId === 'admin' || role === 'SUPER_ADMIN') return 'Super Admin';
    return formatSystemId(actorId, 'USER');
}
