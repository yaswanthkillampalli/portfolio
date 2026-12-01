import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type TypingStatus = 'locked' | 'ready' | 'typing' | 'done'

export interface TypingState {
    order: string[]
    status: Record<string, TypingStatus>
}

const initialState: TypingState = {
    order: [],
    status: {},
}

const typingSlice = createSlice({
    name: 'typing',
    initialState,
    reducers: {
        initSections: (state, action: PayloadAction<string[]>) => {
            state.order = action.payload

            state.status = Object.fromEntries(
                action.payload.map((id, index) => [
                    id,
                    index === 0 ? 'ready' : 'locked',
                ]),
            ) as Record<string, TypingStatus>
        },

        startTyping: (state, action: PayloadAction<string>) => {
            const id = action.payload

            if (state.status[id] === 'ready') {
                state.status[id] = 'typing'
            }
        },

        completeTyping: (state, action: PayloadAction<string>) => {
            const id = action.payload

            state.status[id] = 'done'

            const currentIndex = state.order.indexOf(id)
            const next = state.order[currentIndex + 1]

            if (next && state.status[next] === 'locked') {
                state.status[next] = 'ready'
            }
        },
    },
})

export const {
    initSections,
    startTyping,
    completeTyping,
} = typingSlice.actions

export const selectSectionStatus =
    (id: string) =>
        (state: { typing: TypingState }): TypingStatus | undefined =>
            state.typing.status[id]

export default typingSlice.reducer