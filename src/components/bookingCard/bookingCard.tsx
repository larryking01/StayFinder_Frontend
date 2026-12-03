import styles from './bookingCard.module.scss'
import cover1 from '../../assets/images/hero_4.jpg'
import { useEffect, useState } from 'react'
import { CircleCheck, CircleX, CheckCheck, EllipsisVertical } from 'lucide-react'
import type { BookingCardProps } from '../../types/componentProps/bookingCardProps'
import { formatTripDatesAndCalculateNumberOfNights } from '../../utils/formatTripDatesAndCalculateNumberOfNights'
import { bookingDialogOptions } from '../../data/bookingDialog'
import { useAppDispatch } from '../../hooks/useStore'
import { showToast } from '../../store/features/toastSlice/toast.slice'
import { cancelBooking, deleteBooking } from '../../store/features/bookingSlice/booking.thunks'
import type { BookingDialogOption } from '../../types/booking.dialog.options.model'
import type { Booking } from '../../types/booking.model'












const BookingCard = ({ booking }: BookingCardProps) => {


    const [ bookingStatusText, setBookingStatusText ] = useState<string>('')
    const [ isBookingDialogOpen, setIsBookingDialogOpen ] = useState<boolean>(false)
    const dispatch = useAppDispatch()



    // Updates the booking status text based on the current booking status.
    useEffect(() => {
        if(booking.status === 'confirmed') {
            setBookingStatusText('Booking confirmed') 
        }
        else if(booking.status === 'cancelled') {
            setBookingStatusText('Booking cancelled')
        }
        else {
            setBookingStatusText('Stay completed')
        }

    }, [ booking.status ])



    const handleCancelBooking = async (booking: Booking) => {
        try {
            if(booking.status === 'cancelled') {
                dispatch(showToast({
                    type: 'info',
                    title: 'Already Cancelled',
                    description: 'This booking has already been cancelled.'
                }))
                return
            }

            if(booking.status === 'completed') {
                dispatch(showToast({
                    type: 'info',
                    title: 'Stay Completed',
                    description: 'This stay is already completed and can no longer be cancelled.'
                }))
                return
            }

            await dispatch(cancelBooking(booking.id as string)).unwrap()
        }
        catch(error) {
            dispatch(showToast({
                type: 'error',
                title: 'Cancellation Failed',
                description: "We couldn't cancel your booking. Please try again in a moment."
            }))
        }
    }


    const handleDeleteBooking = async (booking: Booking) => {
        try {
            if(booking.status === 'cancelled' || booking.status === 'completed') {
                await dispatch(deleteBooking(booking.id as string)).unwrap()
                dispatch(showToast({
                    type: 'success',
                    title: 'Booking Deleted',
                    description: 'Your booking has been successfully removed.'
                }))
            }
            else {
                dispatch(showToast({
                    type: 'info',
                    title: 'Cancellation Required',
                    description: 'Please cancel this booking before attempting to delete it.'
                }))
                return
            }
        }
        catch(error) {
            dispatch(showToast({
                type: 'error',
                title: 'Deletion Failed',
                description: "We couldn't delete your booking. Please try again in a moment."
            }))
        }
    }


    const handleDialogItemClicked = (option: BookingDialogOption, booking: Booking) => {
        setIsBookingDialogOpen( false )

        if(option.name === 'Cancel booking') {
            handleCancelBooking(booking)
            return
        }
        else if(option.name === 'Delete booking') {
            handleDeleteBooking(booking)
            return
        }
        else {
            // go to customer care
            return
        }

    }



    return (
        <main className={ styles.bookingCard }>
            <section className={ styles.bookingCard__listings }>
                <article className={ styles.bookingItem }>
                    <div className={ styles.bookingDetails }>
                        <div className={ styles.hotelImage }>
                            <img src={ cover1 } alt="hotel image" />
                        </div>

                        <div className={ styles.bookingSummary }>
                            <h3>{ booking.hotelName }</h3>
                            <p>Booking reference: { booking?.id?.slice(0, 8) }...</p>
                            <p>{ booking.roomType }</p>
                            <p>{ formatTripDatesAndCalculateNumberOfNights(new Date(booking.startDate), new Date(booking.endDate)) }</p>
                            <p>{ booking.numberOfAdults } adults, { booking.numberOfChildren } children, { booking.numberOfRooms } rooms</p>
                            <div className={`${ styles.bookingStatusContainer } ${ styles[`booking--${ booking.status }`]}`}>
                                { 
                                    booking.status === 'confirmed' ? 
                                        <CircleCheck />
                                    : 
                                    booking.status === 'cancelled' ?
                                        <CircleX />
                                    :
                                    <CheckCheck />
                                }
                                <p>
                                    { bookingStatusText }
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className={ styles.pricingInfoAndCTA }>
                       <h3>{ booking.currency } { booking.totalPrice }</h3>
                       <div className={ styles.ellipsisIconContainer } onClick={() => setIsBookingDialogOpen(!isBookingDialogOpen)}>
                            <EllipsisVertical />
                       </div>
                    </div>

                    {
                        isBookingDialogOpen && 
                            <div className={ styles.bookingCard__dialog }>
                                {
                                    bookingDialogOptions.map(option => {
                                        let Icon = option.icon 

                                        return (
                                            <div className={ styles.dialogItem } key={ option.name } onClick={() => handleDialogItemClicked(option, booking)}>
                                                <Icon  />
                                                <p>{ option.name }</p>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                    }
                </article>
            </section>
        </main>
    )
}



export default BookingCard