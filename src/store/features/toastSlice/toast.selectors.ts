import type { Rootstate } from "../../store"







export const getToastVisibility = (state: Rootstate) => state.toast.visible

export const getToastType = (state: Rootstate) => state.toast.type

export const getToastTitle = (state: Rootstate) => state.toast.title

export const getToastDescription = (state: Rootstate) => state.toast.description