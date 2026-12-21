import { SectionRenderer } from '@/components/sections/section-renderer';

export function HomeClientWrapper({ sections }: { sections: any[] }) {
    return (
        <main className="min-h-screen bg-white dark:bg-slate-950 overflow-x-hidden w-full">
            {/* ParticleBackground removed as it is missing definition */}

            <SectionRenderer
                sections={sections}
                viewMode="desktop"
            />
        </main>
    );
}
