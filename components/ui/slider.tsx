"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

const Slider = React.forwardRef<
    HTMLInputElement,
    { value: number[]; min: number; max: number; step: number; onValueChange: (val: number[]) => void; className?: string }
>(({ className, value, min, max, step, onValueChange, ...props }, ref) => (
    <div className={cn("relative flex w-full touch-none select-none items-center", className)}>
        <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value[0]}
            onChange={(e) => onValueChange([Number(e.target.value)])}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            ref={ref}
            {...props}
        />
    </div>
))
Slider.displayName = "Slider"

export { Slider }
