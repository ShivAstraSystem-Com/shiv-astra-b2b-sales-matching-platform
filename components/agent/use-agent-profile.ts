import { useState, useEffect } from 'react'

export interface AgentProfile {
    id: string
    name: string
    role: string
    avatarUrl: string
    welcomeMessage?: string
}

export function useAgentProfile(settings: any) {
    const [currentAgent, setCurrentAgent] = useState<AgentProfile | null>(null)

    useEffect(() => {
        if (!settings?.n8nAgents || !Array.isArray(settings.n8nAgents) || settings.n8nAgents.length === 0) {
            return
        }

        const agents = settings.n8nAgents as AgentProfile[]

        // 1. Check Session Storage
        try {
            const storedId = sessionStorage.getItem('shivastra_active_agent_id')

            if (storedId) {
                const found = agents.find(a => a.id === storedId)
                if (found) {
                    setCurrentAgent(found)
                    return
                }
            }

            // 2. Pick Random (New Session)
            const randomIndex = Math.floor(Math.random() * agents.length)
            const selected = agents[randomIndex]

            sessionStorage.setItem('shivastra_active_agent_id', selected.id)
            setCurrentAgent(selected)

        } catch (e) {
            // Fallback for SSR or errors
            setCurrentAgent(agents[0])
        }

    }, [settings])

    return currentAgent
}
