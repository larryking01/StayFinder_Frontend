import styles from './bookingCard.module.scss'
import cover1 from '../../assets/images/hero_4.jpg'
import { useEffect, useState } from 'react'
import { CircleCheck, CircleX, CircleDashed, EllipsisVertical } from 'lucide-react'
import type { BookingCardProps } from '../../types/componentProps/bookingCardProps'
import { formatTripDatesAndCalculateNumberOfNights } from '../../utils/formatTripDatesAndCalculateNumberOfNights'
import { bookingDialogOptions } from '../../data/bookingDialog'











const BookingCard = ({ booking }: BookingCardProps) => {


    const [ bookingStatusText, setBookingStatusText ] = useState<string>('Booking Pending')
    const [ isBookingDialogOpen, setIsBookingDialogOpen ] = useState<boolean>(false)




    useEffect(() => {
        if(booking.status === 'confirmed') {
            setBookingStatusText('Booking confirmed') 
        }
        else if(booking.status === 'cancelled') {
            setBookingStatusText('Booking rejected')
        }
        else {
            setBookingStatusText('Booking pending')
        }

    }, [ booking.status ])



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
                                    <CircleDashed />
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
                                            <div className={ styles.dialogItem } key={ option.name } onClick={() => setIsBookingDialogOpen( false )}>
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