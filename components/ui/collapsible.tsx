"use client"

import * as React from "react"
import { ChevronsUpDown } from "lucide-react"

const CollapsibleContext = React.createContext<{
    open: boolean
    onOpenChange: (open: boolean) => void
}>({
    open: false,
    onOpenChange: () => { },
})

const Collapsible = React.forwardRef<
    HTMLDivElement,
    {
        open?: boolean
        defaultOpen?: boolean
        onOpenChange?: (open: boolean) => void
    } & React.HTMLAttributes<HTMLDivElement>
>(({ open: openProp, defaultOpen, onOpenChange, children, ...props }, ref) => {
    const [openState, setOpenState] = React.useState(defaultOpen ?? false)
    const open = openProp ?? openState

    const setOpen = React.useCallback(
        (value: boolean) => {
            if (onOpenChange) {
                onOpenChange(value)
            }
            setOpenState(value)
        },
        [onOpenChange]
    )

    return (
        <CollapsibleContext.Provider value={{ open, onOpenChange: setOpen }}>
            <div ref={ref} {...props}>
                {children}
            </div>
        </CollapsibleContext.Provider>
    )
})
Collapsible.displayName = "Collapsible"

const CollapsibleTrigger = React.forwardRef<
    HTMLButtonElement,
    React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, onClick, ...props }, ref) => {
    const { open, onOpenChange } = React.useContext(CollapsibleContext)

    return (
        <button
            ref={ref}
            className={className}
            onClick={(e) => {
                onOpenChange(!open)
                onClick?.(e)
            }}
            type="button"
            {...props}
        >
            {children}
        </button>
    )
})
CollapsibleTrigger.displayName = "CollapsibleTrigger"

const CollapsibleContent = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
    const { open } = React.useContext(CollapsibleContext)

    if (!open) return null

    return (
        <div ref={ref} className={className} {...props}>
            <div className="overflow-hidden animate-in slide-in-from-top-1 fade-in duration-200">
                {children}
            </div>
        </div>
    )
})
CollapsibleContent.displayName = "CollapsibleContent"

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
