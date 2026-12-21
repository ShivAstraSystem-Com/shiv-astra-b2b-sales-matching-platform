import { getAgentSettings } from '@/app/actions/agent-actions'
import { getElevenLabsSettings } from '@/app/actions/elevenlabs-actions'
import { getAiSettings } from '@/app/actions/ai-actions'
import { AgentSettingsForm } from './agent-settings-form'

export const dynamic = 'force-dynamic'

export default async function AgentsPage() {
    const data = await getAgentSettings() || { settings: null, agents: [] }
    const elevenLabsData = await getElevenLabsSettings()
    const aiSettings = await getAiSettings()

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">AI Agents & Configuration</h1>
                    <p className="text-gray-600">Configure your Global Agents, Providers, and Widget behavior.</p>
                </div>
            </div>

            <AgentSettingsForm
                settings={data.settings}
                agents={data.agents}
                elevenLabsSettings={elevenLabsData}
                aiSettings={aiSettings}
            />
        </div>
    )
}
