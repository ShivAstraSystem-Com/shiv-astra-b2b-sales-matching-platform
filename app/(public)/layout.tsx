import { Header } from "@/app/components/Header";
import { Footer } from "@/app/components/Footer";
import { AnalyticsScripts } from "@/app/components/AnalyticsScripts";
import { AgentWidget } from "@/app/components/AgentWidget";
import { SoundManager } from "@/app/components/SoundManager";
import { getAgentSettings, getSoundSettings, getIntegrationSettings } from "@/app/actions";
import { ContactProvider } from '@/components/providers/contact-provider';

export default async function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const data = await getAgentSettings();
    const soundSettings = await getSoundSettings();
    const integrationSettings = await getIntegrationSettings();

    return (
        <ContactProvider settings={integrationSettings}>
            <div className="flex min-h-screen flex-col">
                <AnalyticsScripts />
                <AgentWidget settings={data?.settings} agents={data?.agents || []} />
                <SoundManager initialSettings={soundSettings} />
                <Header />
                <main className="flex-1">
                    {children}
                </main>
                <Footer />
            </div>
        </ContactProvider>
    );
}
