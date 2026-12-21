"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

const TabsContext = React.createContext<{ value?: string; onValueChange?: (value: string) => void }>({})

interface TabsProps {
    value?: string
    defaultValue?: string
    onValueChange?: (value: string) => void
    children: React.ReactNode
    className?: string
}

export const Tabs = ({ value, defaultValue, onValueChange, children, className }: TabsProps) => {
    // Basic controlled/uncontrolled support
    const [localValue, setLocalValue] = React.useState(defaultValue)
    const activeValue = value !== undefined ? value : localValue

    const handleChange = (val: string) => {
        if (value === undefined) setLocalValue(val)
        onValueChange?.(val)
    }

    return (
        <TabsContext.Provider value={{ value: activeValue, onValueChange: handleChange }}>
            <div className={cn("", className)}>{children}</div>
        </TabsContext.Provider>
    )
}

interface TabsListProps {
    className?: string
    children: React.ReactNode
}

export const TabsList = ({ className, children }: TabsListProps) => (
    <div
        className={cn(
            "inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground bg-gray-100",
            className
        )}
    >
        {children}
    </div>
)

interface TabsTriggerProps {
    value: string
    className?: string
    children: React.ReactNode
}

export const TabsTrigger = ({ value, className, children }: TabsTriggerProps) => {
    const { value: activeValue, onValueChange } = React.useContext(TabsContext)
    const isActive = activeValue === value

    return (
        <button
            onClick={() => onValueChange?.(value)}
            className={cn(
                "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                isActive && "bg-background text-foreground shadow bg-white",
                className
            )}
        >
            {children}
        </button>
    )
}

interface TabsContentProps {
    value: string
    className?: string
    children: React.ReactNode
}

export const TabsContent = ({ value, className, children }: TabsContentProps) => {
    const { value: activeValue } = React.useContext(TabsContext)
    if (activeValue !== value) return null

    return (
        <div
            className={cn(
                "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                className
            )}
        >
            {children}
        </div>
    )
}
