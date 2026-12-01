import {
    createListenerMiddleware,
    isAnyOf,
} from '@reduxjs/toolkit'

import {
    toggleTheme,
    setTheme,
    type ThemeMode,
} from './slices/themeSlice'

export const applyTheme = (mode: ThemeMode): void => {
    if (typeof document === 'undefined') return

    document.documentElement.classList.toggle('dark', mode === 'dark')

    try {
        localStorage.setItem('theme', mode)
    } catch {
        // Ignore storage errors
    }
}

export const listenerMiddleware = createListenerMiddleware()

listenerMiddleware.startListening({
    matcher: isAnyOf(toggleTheme, setTheme),

    effect: (_action, api) => {
        const state = api.getState() as { theme: { mode: ThemeMode } }
        applyTheme(state.theme.mode)
    },
})
