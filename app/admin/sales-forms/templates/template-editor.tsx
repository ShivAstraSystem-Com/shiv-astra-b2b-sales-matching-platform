'use client';

import { useState, useRef } from 'react';
import { updateEmailTemplate, testEmailTemplate } from '@/app/actions/email-templates';
import { Loader2, Send, Eye, X, Check } from 'lucide-react';

interface Template {
    id: string;
    templateKey: string;
    subject: string;
    bodyText: string;
    mode: string;
    bodyHtml: string | null;
    format?: string; // New fields might be missing on old objects if type not updated fully in parent
    text_body?: string | null;
    html_body?: string | null;
}

const VARS = [
    { label: 'Applicant Name', value: '{{Name}}' },
    { label: 'Business Name', value: '{{BusinessName}}' },
    { label: 'City', value: '{{City}}' },
    { label: 'Requirement', value: '{{Requirement}}' },
    { label: 'Match Name', value: '{{MatchedBusinessName}}' },
    { label: 'Fit Reason', value: '{{FitReason}}' },
    { label: 'Contact Method', value: '{{ContactMethod}}' },
    { label: 'Next Step', value: '{{NextStep}}' },
    { label: 'Best Time', value: '{{BestTime}}' },
    { label: 'Service Area', value: '{{ServiceArea}}' },
    { label: 'Content Status', value: '{{ContentStatus}}' },
    { label: 'Blocker', value: '{{ContentBlocker}}' },
    { label: 'Delivery Interest', value: '{{DeliveryInterest}}' },
    { label: 'Team Details', value: '{{TeamDetails}}' },
];

export function TemplateEditor({ template }: { template: Template }) {
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [isSendingTest, setIsSendingTest] = useState(false);
    const [previewMode, setPreviewMode] = useState<'TEXT' | 'HTML'>('TEXT');

    // Initial State Logic
    const initialFormat = template.format || 'TEXT';
    const initialText = template.text_body || template.bodyText || '';
    const initialHtml = template.html_body || template.bodyHtml || '';

    const [data, setData] = useState({
        subject: template.subject,
        text_body: initialText,
        html_body: initialHtml,
        format: initialFormat
    });

    const [testEmail, setTestEmail] = useState('');
    const [showTestModal, setShowTestModal] = useState(false);

    // Refs for inserting variables
    const textRef = useRef<HTMLTextAreaElement>(null);
    const htmlRef = useRef<HTMLTextAreaElement>(null);

    const handleCancel = () => {
        setData({
            subject: template.subject,
            text_body: initialText,
            html_body: initialHtml,
            format: initialFormat
        });
        setIsEditing(false);
    };

    const handleSave = async () => {
        // Validation
        if (data.format === 'HTML' && !data.html_body?.trim()) {
            alert('HTML Body cannot be empty for HTML format.');
            return;
        }
        if (data.format === 'BOTH' && (!data.text_body?.trim() || !data.html_body?.trim())) {
            alert('Both Text and HTML bodies are required.');
            return;
        }

        setIsSaving(true);
        try {
            const res = await updateEmailTemplate(template.templateKey, data);
            if (res.success) {
                setIsEditing(false);
            } else {
                alert('Failed to save');
            }
        } catch (e) {
            alert('Error saving');
        } finally {
            setIsSaving(false);
        }
    };

    const handleTestSend = async () => {
        if (!testEmail) return alert('Please enter an email');
        setIsSendingTest(true);
        try {
            const res = await testEmailTemplate({
                to: testEmail,
                subject: data.subject,
                text_body: data.text_body,
                html_body: data.html_body,
                format: data.format
            });
            if (res.success) {
                alert('Test email sent!');
                setShowTestModal(false);
            } else {
                alert('Failed to send: ' + res.error);
            }
        } catch (e) {
            alert('Error sending test email');
        } finally {
            setIsSendingTest(false);
        }
    };

    const insertVariable = (variable: string, target: 'text' | 'html') => {
        const ref = target === 'text' ? textRef.current : htmlRef.current;
        if (!ref) return;

        const start = ref.selectionStart;
        const end = ref.selectionEnd;
        const currentVal = target === 'text' ? data.text_body : data.html_body;

        const newVal = currentVal.substring(0, start) + variable + currentVal.substring(end);

        setData(prev => ({
            ...prev,
            [target === 'text' ? 'text_body' : 'html_body']: newVal
        }));

        // Restore focus (timeout needed for React state update)
        setTimeout(() => {
            ref.focus();
            ref.setSelectionRange(start + variable.length, start + variable.length);
        }, 0);
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-6">
            {/* Header */}
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                    <div className="font-mono font-bold text-slate-800 text-lg">{template.templateKey}</div>
                    <div className="text-xs text-slate-500 mt-1">Format: <span className="font-semibold">{data.format}</span></div>
                </div>

                <div className="flex gap-2 items-center">
                    {!isEditing ? (
                        <>
                            <button onClick={() => setShowTestModal(true)} className="text-xs flex items-center gap-1 text-slate-600 hover:text-slate-900 border border-slate-300 px-3 py-1.5 rounded-md bg-white">
                                <Send size={14} /> Test Send
                            </button>
                            <button
                                onClick={() => setIsEditing(true)}
                                className="text-xs bg-[var(--matte-blue)] text-white px-4 py-1.5 rounded-md hover:bg-[var(--matte-blue-hover)] font-medium"
                            >
                                Edit Template
                            </button>
                        </>
                    ) : (
                        <div className="flex gap-2">
                            <button
                                onClick={handleCancel}
                                disabled={isSaving}
                                className="text-xs text-slate-600 hover:text-slate-900 px-3 py-1.5"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={isSaving}
                                className="text-xs bg-[var(--matte-green)] text-white px-4 py-1.5 rounded-md hover:bg-[var(--matte-green-hover)] flex items-center gap-2"
                            >
                                {isSaving ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />}
                                Save Changes
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Test Send Modal */}
            {showTestModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white rounded-lg p-6 max-w-sm w-full shadow-xl">
                        <h3 className="font-semibold text-lg mb-4">Send Test Email</h3>
                        <input
                            type="email"
                            placeholder="recipient@example.com"
                            className="w-full border p-2 rounded mb-4"
                            value={testEmail}
                            onChange={e => setTestEmail(e.target.value)}
                        />
                        <div className="flex justify-end gap-2">
                            <button onClick={() => setShowTestModal(false)} className="px-3 py-1 text-sm bg-gray-200 rounded">Cancel</button>
                            <button onClick={handleTestSend} disabled={isSendingTest} className="px-3 py-1 text-sm bg-[var(--matte-blue)] text-white rounded flex items-center gap-1">
                                {isSendingTest && <Loader2 size={14} className="animate-spin" />} Send
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Editor Body */}
            <div className="p-6 space-y-6">

                {/* Subject & Format */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="md:col-span-3">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Subject Line</label>
                        <input
                            type="text"
                            value={data.subject}
                            onChange={e => setData(prev => ({ ...prev, subject: e.target.value }))}
                            disabled={!isEditing}
                            className="w-full border-slate-300 rounded-md shadow-sm focus:border-[var(--matte-blue)] focus:ring-1 focus:ring-[var(--matte-blue)] disabled:bg-slate-50"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Format</label>
                        <select
                            value={data.format}
                            onChange={e => setData(prev => ({ ...prev, format: e.target.value }))}
                            disabled={!isEditing}
                            className="w-full border-slate-300 rounded-md shadow-sm focus:border-[var(--matte-blue)] focus:ring-1 focus:ring-[var(--matte-blue)] disabled:bg-slate-50"
                        >
                            <option value="TEXT">Plain Text</option>
                            <option value="HTML">HTML Only</option>
                            <option value="BOTH">Multipart (Text + HTML)</option>
                        </select>
                    </div>
                </div>

                {/* Variable Inserter */}
                {isEditing && (
                    <div className="bg-[var(--matte-blue)]/10 p-2 rounded-md border border-[var(--matte-blue)]/20 flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-semibold text-[var(--matte-blue)] uppercase mr-2">Insert Variable:</span>
                        {VARS.map(v => (
                            <button
                                key={v.value}
                                onClick={() => insertVariable(v.value, (data.format === 'HTML' && !data.format.includes('BOTH')) ? 'html' : 'text')} // Smart default could be improved
                                className="text-[10px] bg-white border border-[var(--matte-blue)]/30 text-[var(--matte-blue)] px-2 py-1 rounded hover:bg-[var(--matte-blue)]/10 transition-colors"
                            >
                                {v.label}
                            </button>
                        ))}
                    </div>
                )}

                {/* Text Body */}
                {(data.format === 'TEXT' || data.format === 'BOTH') && (
                    <div className="relative">
                        <div className="flex justify-between items-center mb-1">
                            <label className="block text-xs font-bold text-slate-500 uppercase">
                                Plain Text Body <span className="text-red-500">*</span>
                            </label>
                            {isEditing && (
                                <div className="flex gap-1">
                                    {VARS.map(v => (
                                        <button key={'text' + v.value} onClick={() => insertVariable(v.value, 'text')} className="text-[10px] text-slate-400 hover:text-[var(--matte-blue)] block sm:hidden">
                                            {v.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                        <textarea
                            ref={textRef}
                            rows={8}
                            value={data.text_body}
                            onChange={e => setData(prev => ({ ...prev, text_body: e.target.value }))}
                            disabled={!isEditing}
                            className="w-full font-mono text-sm border-slate-300 rounded-md shadow-sm focus:border-[var(--matte-blue)] focus:ring-1 focus:ring-[var(--matte-blue)] disabled:bg-slate-50 p-3"
                            placeholder="Enter plain text content here..."
                        />
                    </div>
                )}

                {/* HTML Body */}
                {(data.format === 'HTML' || data.format === 'BOTH') && (
                    <div className="relative pt-4 border-t border-slate-100">
                        <div className="flex justify-between items-center mb-2">
                            <label className="block text-xs font-bold text-slate-500 uppercase">
                                HTML Body <span className="text-red-500">*</span>
                            </label>
                            <div className="flex bg-slate-100 rounded p-0.5">
                                <button
                                    onClick={() => setPreviewMode('TEXT')}
                                    className={`px-3 py-1 text-xs rounded ${previewMode === 'TEXT' ? 'bg-white shadow text-[var(--matte-blue)] font-medium' : 'text-slate-500'}`}
                                >
                                    Code
                                </button>
                                <button
                                    onClick={() => setPreviewMode('HTML')}
                                    className={`px-3 py-1 text-xs rounded ${previewMode === 'HTML' ? 'bg-white shadow text-[var(--matte-blue)] font-medium' : 'text-slate-500'}`}
                                >
                                    Preview
                                </button>
                            </div>
                        </div>

                        {previewMode === 'TEXT' ? (
                            <>
                                <textarea
                                    ref={htmlRef}
                                    rows={12}
                                    value={data.html_body}
                                    onChange={e => setData(prev => ({ ...prev, html_body: e.target.value }))}
                                    disabled={!isEditing}
                                    className="w-full font-mono text-sm border-slate-300 rounded-md shadow-sm focus:border-[var(--matte-blue)] focus:ring-1 focus:ring-[var(--matte-blue)] disabled:bg-slate-50 p-3"
                                    placeholder="<html><body>...</body></html>"
                                />
                                {isEditing && (
                                    <div className="mt-2 flex gap-1 flex-wrap">
                                        <span className="text-xs text-slate-400 mr-2">Insert:</span>
                                        {VARS.map(v => (
                                            <button key={'html' + v.value} onClick={() => insertVariable(v.value, 'html')} className="text-[10px] bg-slate-100 hover:bg-slate-200 px-2 py-0.5 rounded text-slate-600">
                                                {v.label}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="border border-slate-200 rounded-md p-4 bg-white min-h-[300px]">
                                <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: data.html_body || '' }} />
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
