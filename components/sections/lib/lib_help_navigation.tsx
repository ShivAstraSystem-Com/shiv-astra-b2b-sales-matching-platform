import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { ArrowRight, FileText, Phone, MessagesSquare, Search, BookOpen } from 'lucide-react';

const SECTION_SPACING = "py-20";
const H2_STYLE = "text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
const BODY_STYLE = "text-base text-slate-600 dark:text-slate-400 leading-relaxed";

interface NavigationOption {
    icon: React.ReactNode;
    label: string;
    description: string;
    href: string;
}

export const HelpNavigation: React.FC<SectionProps> = ({
    title, subtitle, isEditing, onUpdate
}) => {
    const options: NavigationOption[] = [
        {
            icon: <BookOpen size={24} />,
            label: "Explore Services",
            description: "See what systems we build",
            href: "/services"
        },
        {
            icon: <FileText size={24} />,
            label: "View Case Studies",
            description: "Real results, real clients",
            href: "/case-studies"
        },
        {
            icon: <Search size={24} />,
            label: "Browse FAQ",
            description: "Common questions answered",
            href: "/faq"
        },
        {
            icon: <MessagesSquare size={24} />,
            label: "Ask Agent",
            description: "Talk to ShivAstra AI",
            href: "/agent"
        },
        {
            icon: <Phone size={24} />,
            label: "Contact Us",
            description: "Direct conversation",
            href: "/contact"
        }
    ];

    return (
        <section className={`${SECTION_SPACING} bg-white dark:bg-slate-950`}>
            <div className="max-w-6xl mx-auto px-4">
                <div className="text-center mb-12 max-w-2xl mx-auto">
                    <h2 className={H2_STYLE + " mb-4"}>
                        <EditableText value={title || "Not sure where to go?"} onChange={(val) => onUpdate?.('title', val)} isEditing={isEditing} />
                    </h2>
                    <p className={BODY_STYLE}>
                        <EditableText value={subtitle || "Take your time. Here are a few clear paths forward."} onChange={(val) => onUpdate?.('subtitle', val)} isEditing={isEditing} tag="span" />
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {options.map((option, index) => (
                        <a
                            key={index}
                            href={option.href}
                            className="group bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl p-6 hover:border-[var(--matte-blue)]/30 dark:hover:border-[var(--matte-blue)]/40 hover:bg-[var(--matte-blue)]/5 dark:hover:bg-[var(--matte-blue)]/10 transition-all cursor-pointer"
                        >
                            <div className="text-[var(--matte-blue)] mb-3 group-hover:scale-110 transition-transform">
                                {option.icon}
                            </div>
                            <h3 className="font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
                                {option.label}
                                <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                            </h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400">{option.description}</p>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};
