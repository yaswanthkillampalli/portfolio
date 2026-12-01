import { combineReducers, configureStore } from '@reduxjs/toolkit'

import themeReducer from './slices/themeSlice'
import navReducer from './slices/navSlice'
import typingReducer from './slices/typingSlice'

import {
    listenerMiddleware,
    applyTheme,
} from './listeners'

const rootReducer = combineReducers({
    theme: themeReducer,
    nav: navReducer,
    typing: typingReducer,
})

export type RootState = ReturnType<typeof rootReducer>

export const store = configureStore({
    reducer: rootReducer,

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().prepend(
            listenerMiddleware.middleware,
        ),
})

export type AppDispatch = typeof store.dispatch

applyTheme(store.getState().theme.mode)
