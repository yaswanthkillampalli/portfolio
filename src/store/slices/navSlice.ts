import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface NavState {
    activeSection: string
    mobileOpen: boolean
}

const initialState: NavState = {
    activeSection: 'hero',
    mobileOpen: false,
}

const navSlice = createSlice({
    name: 'nav',
    initialState,
    reducers: {
        setActiveSection: (state, action: PayloadAction<string>) => {
            state.activeSection = action.payload
        },

        toggleMobileMenu: (state) => {
            state.mobileOpen = !state.mobileOpen
        },

        closeMobileMenu: (state) => {
            state.mobileOpen = false
        },
    },
})

export const {
    setActiveSection,
    toggleMobileMenu,
    closeMobileMenu,
} = navSlice.actions

export const selectActiveSection = (
    state: { nav: NavState },
): string => state.nav.activeSection

export const selectMobileOpen = (
    state: { nav: NavState },
): boolean => state.nav.mobileOpen

export default navSlice.reducer