export interface ToastSliceType {
    visible?: boolean,
    type: 'success' | 'error' | 'info',
    title: string,
    description: string
}


export const initialToastState: ToastSliceType = {
    visible: false,
    type: 'success',
    title: '',
    description: ''
}