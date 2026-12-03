import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { initialToastState, type ToastSliceType } from "./toast.initialState";








export const toastSlice = createSlice({
    name: 'toast',
    initialState: initialToastState,
    reducers: {
        showToast: (state, action:PayloadAction<ToastSliceType>) => {
            state.visible = true
            state.type =  action.payload.type
            state.title = action.payload.title
            state.description = action.payload.description
        },
        clearToast: (state) => {
            state.visible = false
            state.type = 'success'
            state.title = ''
            state.description = ''
        }
    }
})



// make actions accessible to other components
export const { showToast, clearToast } = toastSlice.actions

// make the rooms reducer accessible to the store.
export default toastSlice.reducer