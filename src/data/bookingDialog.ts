import type { BookingDialogOption } from "../types/booking.dialog.options.model"
import { Info, CircleX, Trash, BadgeQuestionMark }  from 'lucide-react'






export const bookingDialogOptions: BookingDialogOption[] = [
    {
        name: 'View booking',
        icon: Info
    },
    {
        name: 'Cancel booking',
        icon: CircleX
    },
    {
        name: 'Delete booking',
        icon: Trash
    },
    {
        name: 'Customer service',
        icon: BadgeQuestionMark
    }
]