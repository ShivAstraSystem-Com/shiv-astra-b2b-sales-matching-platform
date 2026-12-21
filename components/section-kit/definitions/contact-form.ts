import { SectionDefinition } from '../types'
import { Mail } from 'lucide-react'
import { ContactFormSection } from '../../sections/interactive/contact-form-section'

export const contactFormDefinition: SectionDefinition = {
    type: 'contact_form',
    label: 'Contact Form',
    category: 'Interactive',
    component: ContactFormSection,
    icon: Mail,
    schema: {
        headline: {
            type: 'text',
            label: 'Headline',
            default: 'Get in Touch',
        },
        email: {
            type: 'text',
            label: 'Contact Email',
            default: 'hello@example.test',
        },
        phone: {
            type: 'text',
            label: 'Phone Number',
            default: '+1 (555) 123-4567',
        },
        address: {
            type: 'text',
            label: 'Address',
            default: '123 Innovation Drive, Tech City, CA',
        },
        successMessage: {
            type: 'text',
            label: 'Success Message',
            default: 'Thanks for reaching out! We will get back to you shortly.',
        },
    },
    defaultProps: {
        headline: 'Get in Touch',
        email: 'hello@example.test',
        phone: '+1 (555) 123-4567',
        address: '123 Innovation Drive, Tech City, CA',
        successMessage: 'Thanks for reaching out! We will get back to you shortly.',
        style: {
            paddingTop: '80px',
            paddingBottom: '80px',
            theme: 'light',
        },
    },
}
