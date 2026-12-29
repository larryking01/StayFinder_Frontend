import styles from './roomCard.module.scss'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import type { RoomCardProp } from '../../types/componentProps/roomCardProps'
import cover1 from '../../assets/images/hero_2.jpg'
import { CircleSmall } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '../../hooks/useStore'
import { setSelectedRoom } from '../../store/features/roomsSlice/rooms.slice'
import { selectStartDate, selectEndDate, selectNumberOfRooms, selectAdultGuests, selectChildGuests } from '../../store/features/reservationSlice/reservation.selectors'
import { formatNumberOfRoomsText } from '../../utils/formatNumberOfRoomsText'
import { calculateNumberOfNights } from '../../utils/calculateNumberOfNights'
import { calculateBookingTotalWithTax } from '../../utils/calculateBookingTotal'
import type { BookingTotalWithTax } from '../../types/bookingTotal.type'

import { storeTripDates, storeNumberOfAdultGuests, storeNumberOfChildGuests, storeNumberOfRooms } from '../../utils/persistReservationDetails'
import { showToast } from '../../store/features/toastSlice/toast.slice'












const RoomCard = ({ roomItem }: RoomCardProp) => {

    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    const startDate = useAppSelector( selectStartDate )
    const endDate = useAppSelector( selectEndDate )
    const numberOfRooms = useAppSelector( selectNumberOfRooms )
    const adultGuests = useAppSelector( selectAdultGuests )
    const childGuests = useAppSelector( selectChildGuests )
    const [ numbeOfNightsText, setNumberOfNightsText ] = useState('nights')
    const [ totalBookingFee, setTotalBookingFee ] = useState<BookingTotalWithTax>({ vat: 0, nhil: 0, getFundLevy: 0, totalBeforeTax: 0, totalTax: 0, total: 0 })
    



    // Updates the number of nights text on room card based on the selected start and end dates.
    useEffect(() => {
        const numberOfNights = calculateNumberOfNights( startDate, endDate )

        if(!numberOfNights) {
           return
        } 
        else if(numberOfNights > 1 || numberOfNights === 0) {
            return
        }
        else {
            setNumberOfNightsText('night')
            return
        }

    }, [ startDate, endDate ])


    // Recalculates the total booking fee, including taxes, whenever the selected dates or number of rooms changes.
    useEffect(() => {
        const numberOfNights = calculateNumberOfNights( startDate, endDate )

        if(!numberOfNights) {
            // invalid booking dates
            return
        }

        setTotalBookingFee(calculateBookingTotalWithTax( roomItem.price, numberOfNights, numberOfRooms ))

    }, [ startDate, endDate, numberOfRooms ])



    // persist reservation details in local storage
    const persistReservationDetails = () => {
        storeTripDates( startDate, endDate )
        storeNumberOfAdultGuests( adultGuests )
        storeNumberOfChildGuests( childGuests )
        storeNumberOfRooms( numberOfRooms )
        // storeSearchDestination( searchDestination )
    }



    const navigateToCheckout = () => {

        dispatch(setSelectedRoom( roomItem ))

        // check if user has selected trip dates before navigating to checkout.
        if(!startDate || !endDate || startDate.getTime() === endDate.getTime()) 
        {
            dispatch(showToast({
                type: 'info',
                title: 'Travel Dates Required',
                description: 'Please select your check-in and check-out dates to continue.'
            }))
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            })
            return
        }

        persistReservationDetails();
        navigate(`/checkout/${ roomItem.hotelName }/${ roomItem.hotelId }/${ roomItem.id }`)
    }



    return (
        <article className={ styles.roomItem }>
            <section className={ styles.coverImage }>
                <img src={ cover1 } />
            </section>


            <section className={ styles.roomInfo }>
                <h3>{ roomItem.roomType }</h3>
                {/* <ReviewSummary /> */}

                <h4>Features</h4>
                {
                    roomItem.features.slice(0, 5).map(feature => (
                        <p className={ styles.flexParagraph }> 
                            <CircleSmall size={ 15 } className={ styles.icon }/>
                            { feature }
                        </p>
                    ))
                }
            </section>
    

            <section className={ styles.roomInfo }>
                <h3>Cancellation Policy</h3>
                {
                    roomItem.cancellationPolicy.map(policy => (
                        <p className={ styles.flexParagraph }> 
                            <CircleSmall size={ 15 } className={ styles.icon }/>
                            { policy }
                        </p>
                    ))
                }
            </section>
            

            <section className={ styles.roomInfo }>
                <h3>Pricing - GHS { roomItem.price } per night</h3>
                <div className={ styles.pricingItem }>
                    <p className={ styles.flexParagraph }>
                        <span>{ formatNumberOfRoomsText( numberOfRooms ) }</span>
                        <span>x</span>
                        <span>{ calculateNumberOfNights( startDate, endDate) } { numbeOfNightsText  }</span>
                    </p>
                    <p className={ styles.priceIndicator }>GHS { totalBookingFee.totalBeforeTax }</p>
                </div>

                <div className={ styles.pricingItem }>
                    <p className={ styles.flexParagraph }>Total (incl. taxes)</p>
                    <p className={ styles.priceTotal }>GHS { totalBookingFee.total }</p>
                </div>

                <div className={ styles.pricingItem }>
                    <p className={ styles.remaningRoomsTtext }>We have { roomItem.numberOfRoomsAvailable } left!</p>
                </div>

                <button className={ styles.reserveBtn } onClick={ navigateToCheckout }>Reserve</button>
                <p className={ styles.notChargedText }>You will not be charged yet</p>
            </section>
        </article>
    )

}




export default RoomCard