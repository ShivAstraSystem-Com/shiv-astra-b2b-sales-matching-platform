export interface TeamModule {
    key: string;
    label: string;
    route: string;
    apiPattern: string;
}

export const TEAM_MODULES: TeamModule[] = [
    {
        key: 'sales_match',
        label: 'Sales Match',
        route: '/team/sales-match',
        apiPattern: '/api/team/sales-match'
    },
    {
        key: 'forms_manager',
        label: 'Forms Manager',
        route: '/team/forms',
        apiPattern: '/api/team/forms'
    },
    {
        key: 'leads',
        label: 'Leads',
        route: '/team/leads',
        apiPattern: '/api/team/leads'
    },
    {
        key: 'email_logs',
        label: 'Email Logs',
        route: '/team/email-logs',
        apiPattern: '/api/team/email-logs'
    },
    {
        key: 'whatsapp',
        label: 'WhatsApp',
        route: '/team/whatsapp',
        apiPattern: '/api/team/whatsapp'
    }
];

export function getModuleByRoute(route: string): TeamModule | undefined {
    return TEAM_MODULES.find(m => route.startsWith(m.route));
}

export function getModuleByApiKey(apiPath: string): TeamModule | undefined {
    return TEAM_MODULES.find(m => apiPath.startsWith(m.apiPattern));
}
