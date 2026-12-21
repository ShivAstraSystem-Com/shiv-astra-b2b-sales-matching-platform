"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

// Simplified Select - Wrapping native select for speed
// Shadcn Select is complex (Radix), this is a "good enough" native wrapper for now.

const SelectContext = React.createContext<{ value?: string; onValueChange?: (value: string) => void }>({})

export const Select = ({ children, value, onValueChange }: any) => {
    return <SelectContext.Provider value={{ value, onValueChange }}>{children}</SelectContext.Provider>
}

export const SelectTrigger = ({ children, className }: any) => {
    return <div className={cn("hidden", className)}>{children}</div> // Native select handles trigger
}

export const SelectValue = ({ placeholder }: any) => null // Native select handles placeholder

export const SelectContent = ({ children }: any) => {
    const { value, onValueChange } = React.useContext(SelectContext)
    const childrenArray = React.Children.toArray(children) as React.ReactElement[]

    return (
        <select
            value={value}
            onChange={(e) => onValueChange?.(e.target.value)}
            className="flex h-9 w-full items-center justify-between rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
        >
            {childrenArray.map((child: any) => (
                <option key={child.props.value} value={child.props.value}>
                    {child.props.children}
                </option>
            ))}
        </select>
    )
}

export const SelectItem = ({ value, children }: any) => null // Handled in SelectContent by mapping children props
