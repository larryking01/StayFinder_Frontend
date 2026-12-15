import type { BookingDialogOption } from "../types/booking.dialog.options.type"
import { CircleX, Trash, BadgeQuestionMark }  from 'lucide-react'









export const bookingDialogOptions: BookingDialogOption[] = [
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