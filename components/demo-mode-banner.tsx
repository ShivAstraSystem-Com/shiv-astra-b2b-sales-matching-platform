export function DemoModeBanner() {
    if (process.env.DEMO_MODE !== 'true' || process.env.NODE_ENV === 'production') {
        return null;
    }

    return (
        <div
            role="status"
            aria-label="Demo mode notice"
            className="w-full bg-amber-500 text-slate-950 text-xs font-bold tracking-wider uppercase text-center py-1.5 px-4 border-b border-amber-600/40 z-[100] relative"
        >
            DEMO MODE — LOCAL TEST ENVIRONMENT · Synthetic Data Only · External Payments, Emails &amp; APIs Disabled
        </div>
    );
}
