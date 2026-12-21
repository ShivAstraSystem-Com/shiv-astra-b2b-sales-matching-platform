import { useState, useCallback } from 'react'

export function useHistory<T>(initialState: T) {
    const [history, setHistory] = useState<T[]>([initialState])
    const [currentIndex, setCurrentIndex] = useState(0)

    // Navigate
    const canUndo = currentIndex > 0
    const canRedo = currentIndex < history.length - 1

    const undo = useCallback(() => {
        if (canUndo) {
            setCurrentIndex(prev => prev - 1)
            return history[currentIndex - 1]
        }
        return null
    }, [canUndo, currentIndex, history])

    const redo = useCallback(() => {
        if (canRedo) {
            setCurrentIndex(prev => prev + 1)
            return history[currentIndex + 1]
        }
        return null
    }, [canRedo, currentIndex, history])

    const pushState = useCallback((newState: T) => {
        setHistory(prev => {
            // Remove future states if we were in the middle of history
            const newHistory = prev.slice(0, currentIndex + 1)
            return [...newHistory, newState]
        })
        setCurrentIndex(prev => prev + 1)
    }, [currentIndex])

    const currentState = history[currentIndex]

    return {
        state: currentState,
        pushState,
        undo,
        redo,
        canUndo,
        canRedo,
        history
    }
}
