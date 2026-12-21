"use client";

import React, { useState } from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { CalculatorWorkflowBg } from '@/components/sections/studio/shared/workflow-overlay';
import ShivAstraLogo from '@/components/sections/studio/shared/shiv-astra-logo';
import { Clock, IndianRupee, Calendar, AlertCircle, CheckCircle, Zap } from 'lucide-react';

const CalculatorSection: React.FC<SectionProps> = ({
    title, subtitle, isEditing, onUpdate
}) => {
    // State
    const [hoursPerDay, setHoursPerDay] = useState(8);
    const [salary, setSalary] = useState(50000);
    const [daysPerMonth, setDaysPerMonth] = useState(22);

    // Constants
    const EFFICIENCY_BOOST = 0.68; // 68%
    const STANDARD_WORK_HOURS_PER_DAY = 8;
    const defaultTitle = "ROI Calculator";
    const defaultSubtitle = "Calculate how much you can save by automating manual tasks.";

    // Calculations
    const monthlyTotalHours = hoursPerDay * daysPerMonth;
    const totalWorkHoursAvailable = daysPerMonth * STANDARD_WORK_HOURS_PER_DAY;
    const hourlyRate = totalWorkHoursAvailable > 0 ? salary / totalWorkHoursAvailable : 0;
    const currentCost = monthlyTotalHours * hourlyRate;

    const timeReclaimed = Math.round(monthlyTotalHours * EFFICIENCY_BOOST);
    const valueUnlocked = Math.round(currentCost * EFFICIENCY_BOOST);
    const minutesSaved = timeReclaimed * 60;

    return (
        <section className={`py-24 relative z-10 bg-slate-950 overflow-hidden`}>
            <CalculatorWorkflowBg />
            <div className="max-w-6xl mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        <EditableText value={title || defaultTitle} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                    </h2>
                    <div className="text-slate-400 text-lg">
                        <EditableText value={subtitle || defaultSubtitle} onChange={v => onUpdate?.('subtitle', v)} isEditing={isEditing} />
                    </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 items-stretch">

                    {/* LEFT COLUMN: Inputs */}
                    <div className="lg:col-span-7 space-y-6">
                        {/* Input Card */}
                        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
                            {/* Slider 1: Hours */}
                            <div className="mb-8">
                                <div className="flex justify-between items-center mb-4">
                                    <label htmlFor="hours-input" className="flex items-center gap-2 text-slate-300 font-medium">
                                        <Clock size={18} className="text-blue-500" /> Hours of manual work per day
                                    </label>
                                    <span className="bg-slate-800 text-blue-400 font-bold px-3 py-1 rounded-lg border border-slate-700 text-sm">
                                        {hoursPerDay} hours
                                    </span>
                                </div>
                                <input
                                    id="hours-input"
                                    type="range" min="0" max="10" step="0.5"
                                    value={hoursPerDay}
                                    onChange={(e) => setHoursPerDay(Number(e.target.value))}
                                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                />
                                <div className="flex justify-between text-xs text-slate-500 mt-2 font-mono">
                                    <span>0h</span>
                                    <span>5h</span>
                                    <span>10h</span>
                                </div>
                            </div>

                            {/* Slider 2: Salary */}
                            <div className="mb-8">
                                <div className="flex justify-between items-center mb-4">
                                    <label htmlFor="salary-input" className="flex items-center gap-2 text-slate-300 font-medium">
                                        <IndianRupee size={18} className="text-blue-500" /> Monthly staff cost (Salary)
                                    </label>
                                    <span className="bg-slate-800 text-blue-400 font-bold px-3 py-1 rounded-lg border border-slate-700 text-sm">
                                        ₹{salary.toLocaleString()}
                                    </span>
                                </div>
                                <input
                                    id="salary-input"
                                    type="range" min="10000" max="500000" step="1000"
                                    value={salary}
                                    onChange={(e) => setSalary(Number(e.target.value))}
                                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                />
                                <div className="flex justify-between text-xs text-slate-500 mt-2 font-mono">
                                    <span>₹10k</span>
                                    <span>₹250k</span>
                                    <span>₹5L+</span>
                                </div>
                            </div>

                            {/* Input 3: Days */}
                            <div>
                                <label htmlFor="days-input" className="flex items-center gap-2 text-slate-300 font-medium mb-4">
                                    <Calendar size={18} className="text-blue-500" /> Work days per month
                                </label>
                                <input
                                    id="days-input"
                                    type="number"
                                    value={daysPerMonth}
                                    onChange={(e) => setDaysPerMonth(Number(e.target.value))}
                                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 text-white focus:ring-2 focus:ring-blue-600 outline-none"
                                />
                            </div>
                        </div>

                        {/* Summary Box */}
                        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1 h-full bg-orange-500"></div>
                            <h4 className="text-orange-500 font-bold flex items-center gap-2 mb-2">
                                <AlertCircle size={20} /> Current Manual Cost
                            </h4>
                            <p className="text-slate-400 text-sm mb-6">
                                You currently spend about <strong className="text-white">{monthlyTotalHours} hours/month</strong> on this.
                            </p>
                            <div>
                                <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Cost to Business</p>
                                <div className="text-3xl font-bold text-white">
                                    ₹{Math.round(currentCost).toLocaleString()}<span className="text-lg text-slate-500 font-normal">/mo</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Results */}
                    <div className="lg:col-span-5">
                        <div className="h-full bg-slate-900 border border-slate-800 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between shadow-2xl">
                            {/* Green Glow/Border Effect */}
                            <div className="absolute inset-0 border-2 border-green-500/20 rounded-3xl pointer-events-none"></div>
                            <div className="absolute -right-20 -bottom-20 opacity-5">
                                <ShivAstraLogo className="w-64 h-64 text-white" />
                            </div>

                            <div>
                                <div className="flex justify-between items-start mb-8">
                                    <h3 className="text-xl font-bold text-white flex items-center gap-3">
                                        <CheckCircle size={24} className="text-green-500" /> Potential Savings
                                    </h3>
                                    <span className="bg-green-500/10 text-green-400 text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full border border-green-500/20 uppercase tracking-wide">
                                        {EFFICIENCY_BOOST * 100}% Efficiency Boost
                                    </span>
                                </div>

                                <div className="mb-8">
                                    <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-2">Time Reclaimed</p>
                                    <div className="text-5xl font-bold text-white mb-2">
                                        {timeReclaimed} <span className="text-2xl text-slate-500">hrs/mo</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-green-400 text-sm">
                                        <Zap size={14} fill="currentColor" /> {minutesSaved.toLocaleString()} minutes of automated work
                                    </div>
                                </div>
                            </div>

                            <div className="border-t border-slate-800 pt-8 mt-auto relative z-10">
                                <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-2">Value Unlocked</p>
                                <div className="text-5xl font-bold text-green-400">
                                    ₹{valueUnlocked.toLocaleString()} <span className="text-2xl text-slate-500 text-white">/mo</span>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default CalculatorSection;
