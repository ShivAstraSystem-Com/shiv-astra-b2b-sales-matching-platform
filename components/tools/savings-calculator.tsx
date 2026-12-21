"use client";

import React, { useState } from 'react';
import { IndianRupee } from 'lucide-react';
import { StandardCard } from '../ui/cards';

export default function SavingsCalculator() {
    const [hoursPerDay, setHoursPerDay] = useState(3);
    const [hourlyRate, setHourlyRate] = useState(2500);
    const [daysPerWeek, setDaysPerWeek] = useState(5);

    // Logic: 68% factor of time saved
    // Calculated during render to avoid useEffect synchronization issues
    const totalWeeklyHours = hoursPerDay * daysPerWeek;
    const totalMonthlyHours = totalWeeklyHours * 4;
    const savedMonthlyHours = totalMonthlyHours * 0.68;

    const monthlySavings = Math.round(savedMonthlyHours * hourlyRate);
    const yearlySavings = Math.round(monthlySavings * 12);

    const formatCurrency = (val: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(val);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

            {/* Inputs */}
            <div className="space-y-8">
                <div>
                    <label className="flex justify-between text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                        <span>Manual Work Hours / Day</span>
                        <span className="text-blue-600 font-bold">{hoursPerDay} Hrs</span>
                    </label>
                    <input
                        type="range" min="1" max="12" step="0.5"
                        value={hoursPerDay}
                        onChange={(e) => setHoursPerDay(parseFloat(e.target.value))}
                        className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
                        title="Manual Work Hours Per Day"
                        placeholder="Hours"
                    />
                </div>

                <div>
                    <label className="flex justify-between text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                        <span>Hourly Value (INR)</span>
                        <span className="text-blue-600 font-bold">₹{hourlyRate}</span>
                    </label>
                    <input
                        type="range" min="500" max="10000" step="100"
                        value={hourlyRate}
                        onChange={(e) => setHourlyRate(parseInt(e.target.value))}
                        className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
                        title="Hourly Value in INR"
                        placeholder="Rate"
                    />
                </div>

                <div>
                    <label className="flex justify-between text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                        <span>Work Days / Week</span>
                        <span className="text-blue-600 font-bold">{daysPerWeek} Days</span>
                    </label>
                    <input
                        type="range" min="1" max="7" step="1"
                        value={daysPerWeek}
                        onChange={(e) => setDaysPerWeek(parseInt(e.target.value))}
                        className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
                        title="Work Days Per Week"
                        placeholder="Days"
                    />
                </div>
            </div>

            {/* Result Card */}
            <StandardCard className="border-l-4 border-l-green-500 !p-10 transform transition-all hover:scale-105">
                <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full text-green-600 dark:text-green-400">
                        <IndianRupee size={32} />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-slate-600 dark:text-slate-400">Potential Savings</h3>
                        <p className="text-sm text-slate-500">Based on ShivAstra efficiency protocols</p>
                    </div>
                </div>

                <div className="space-y-2">
                    <div className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
                        {formatCurrency(monthlySavings)}
                        <span className="text-lg text-slate-400 font-normal ml-2">/mo</span>
                    </div>
                    <div className="text-xl text-green-600 dark:text-green-400 font-bold">
                        {formatCurrency(yearlySavings)} / year
                    </div>
                </div>
            </StandardCard>

        </div>
    );
}
