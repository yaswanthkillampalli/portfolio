import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type ThemeMode = 'light' | 'dark'

interface ThemeState {
    mode: ThemeMode
}

const readInitialTheme = (): ThemeMode => {
    if (typeof window === 'undefined') return 'dark'

    try {
        const saved = localStorage.getItem('theme')

        if (saved === 'light' || saved === 'dark') {
            return saved
        }
    } catch {
        // Storage access may be blocked
    }

    return window.matchMedia('(prefers-color-scheme: light)').matches
        ? 'light'
        : 'dark'
}

const initialState: ThemeState = {
    mode: readInitialTheme(),
}

const themeSlice = createSlice({
    name: 'theme',
    initialState,
    reducers: {
        toggleTheme: (state) => {
            state.mode = state.mode === 'dark' ? 'light' : 'dark'
        },

        setTheme: (state, action: PayloadAction<ThemeMode>) => {
            state.mode = action.payload
        },
    },
})

export const { toggleTheme, setTheme } = themeSlice.actions

export const selectTheme = (state: { theme: ThemeState }): ThemeMode =>
    state.theme.mode

export default themeSlice.reducer