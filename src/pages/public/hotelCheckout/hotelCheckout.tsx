import styles from './hotelCheckout.module.scss'
import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router'
import { Check, TrendingUp, X, Info } from 'lucide-react'

import { useAppSelector, useAppDispatch } from '../../../hooks/useStore'
import { selectChosenHotel, selectHotelsLoadingState } from '../../../store/features/hotelSlice/hotel.selectors'
import { fetchSelectedHotelById } from '../../../store/features/hotelSlice/hotel.thunks'
import { fetchRoomById } from '../../../store/features/roomsSlice/rooms.thunk'
import { selectChosenRoom, selectRoomsLoadingState } from '../../../store/features/roomsSlice/rooms.selectors'
import { selectNumberOfRooms, selectReservationDetails } from '../../../store/features/reservationSlice/reservation.selectors'
import { selectCurrentUser } from '../../../store/features/userSlice/user.selectors'
import Loading from '../../../components/loading/loading'
import ReviewSummary from '../../../components/reviewSummary/reviewSummary'
import { BookingFlowStepper } from '../../../components/bookingFlowStepper/bookingFlowStepper'
import { formatTripDatesAndCalculateNumberOfNights } from '../../../utils/formatTripDatesAndCalculateNumberOfNights'
import type { Booking } from '../../../types/booking.model'
import { calculateNumberOfNights } from '../../../utils/calculateNumberOfNights'
import { selectIsSubmittingBooking } from '../../../store/features/bookingSlice/booking.selectors'
import { addNewBooking } from '../../../store/features/bookingSlice/booking.thunks'
import LoadingSpinner from '../../../components/loadingSpinner/loadingSpinner'
import { initializeTripDates, initializeAdultGuests, initializeChildGuests, initializeRooms } from '../../../store/features/reservationSlice/reservation.thunks'
import { calculateBookingTotalWithTax } from '../../../utils/calculateBookingTotal'
import type { BookingTotalWithTax } from '../../../types/bookingTotal.model'
import { formatNumberOfRoomsText } from '../../../utils/formatNumberOfRoomsText'
import { showToast } from '../../../store/features/toastSlice/toast.slice'










const HotelCheckout = () => {


    const { hotelId, roomId } = useParams()
    const [ showCouponForm, setShowCouponForm ] = useState( false )
    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    const selectedHotel = useAppSelector( selectChosenHotel )
    const selectedRoom = useAppSelector( selectChosenRoom )
    const isLoadingHotel = useAppSelector( selectHotelsLoadingState )
    const isLoadingRoom = useAppSelector( selectRoomsLoadingState )
    const reservationDetails = useAppSelector( selectReservationDetails )
    const authenticatedUser = useAppSelector( selectCurrentUser )
    const isSubmittingBooking = useAppSelector( selectIsSubmittingBooking )
    const numberOfRooms = useAppSelector( selectNumberOfRooms )
    const [ totalBookingFee, setTotalBookingFee ] = useState<BookingTotalWithTax>({ vat: 0, nhil: 0, getFundLevy: 0, totalBeforeTax: 0, totalTax: 0, total: 0 })
    const [ numbeOfNightsText, setNumberOfNightsText ] = useState('nights')


    // booking form data
    const [ firstName, setFirstName ] = useState<string>('')
    const [ lastName, setLastName ] = useState<string>('')
    const [ email, setEmail ] = useState<string>('')
    const [ countryCode, setCountryCode ] = useState<string>('')
    const [ phoneNumber, setPhoneNumber ] = useState<string>('')
    const [ cardHolderName, setCardHolderName ] = useState<string>('')
    const [ cardNumber, setCardNumber ] = useState<string>('')
    const [ expiryDate, setExpiryDate ] = useState<string>('')
    const [ securityCode, setSecurityCode ] = useState<string>('')
    const [ specialRequests, setSpecialRequests ] = useState<string>('') 
    const [ couponCode, setCouponCode ] = useState<string>('')



    // Fetches the selected hotel's details by ID if no hotel is currently selected.
    useEffect(() => {
        if(!selectedHotel) {
            dispatch(fetchSelectedHotelById( hotelId as string ))
        }

    },[ dispatch, selectedHotel, hotelId ])


    // Fetches the selected room's details by ID if no room is currently selected.
    useEffect(() => {
        if(!selectedRoom) {
            dispatch(fetchRoomById( roomId as string ))
        }

    }, [dispatch, roomId, selectedRoom])


    // Initializes the trip dates in the Redux store if either the start date or end date is missing.
    useEffect(() => {
        if( reservationDetails.startDate && reservationDetails.endDate ) {
            return
        }

        dispatch(initializeTripDates())

    }, [ dispatch, reservationDetails.startDate, reservationDetails.endDate ])


    // Initializes the adult guest count, child guest count, and room count in the Redux store when the component mounts.
    useEffect(() => {
        dispatch(initializeAdultGuests())
        dispatch(initializeChildGuests())
        dispatch(initializeRooms())

    },[])


    // Updates the night label to singular when the selected trip dates span exactly one night.
    useEffect(() => {
        let numberOfNights = calculateNumberOfNights( reservationDetails.startDate, reservationDetails.endDate )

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

    }, [ reservationDetails.startDate, reservationDetails.endDate ])


    // Recalculates the total booking fee, including taxes, whenever the trip dates, number of rooms, or selected room changes, skipping the calculation if the booking dates are invalid.
    useEffect(() => {
        const numberOfNights = calculateNumberOfNights( reservationDetails.startDate, reservationDetails.endDate )

        if(!numberOfNights) {
            // invalid booking dates
            return
        }

        setTotalBookingFee(calculateBookingTotalWithTax( selectedRoom?.price!, numberOfNights, numberOfRooms ))

    }, [ reservationDetails.startDate, reservationDetails.endDate, numberOfRooms, selectedRoom ])



    const handleSubmitBooking = async (e: React.SubmitEvent) => {
        try {
            e.preventDefault()

            if(!authenticatedUser) {
                dispatch(showToast({
                    type: 'info',
                    title: 'Login Required',
                    description: "Almost there! Please log in to continue with your booking. Once you're signed in, you'll be able to complete your reservation."
                }))
                return 
            }

            const bookingPayload: Booking = {
                userId: authenticatedUser.id,
                userEmail: email,
                hotelId: selectedHotel!.id,
                hotelName: selectedHotel!.hotelName,
                hotelCoverImage: selectedHotel!.coverImageURL,
                roomId: selectedRoom!.id,
                roomType: selectedRoom!.roomType,
                startDate: reservationDetails.startDate!,
                endDate: reservationDetails.endDate!,
                numberOfNights: calculateNumberOfNights(reservationDetails.startDate, reservationDetails.endDate )!,
                numberOfAdults: reservationDetails.adultGuests,
                numberOfChildren: reservationDetails.childGuests,
                numberOfRooms: reservationDetails.numberOfRooms,
                pricePerNight: selectedRoom!.price,
                totalPrice: selectedRoom!.price,
                currency: 'GHS',
                status: 'confirmed',
                paymentStatus: 'paid',
            }




            // initiate payment flow

            await dispatch(addNewBooking(bookingPayload)).unwrap()
            dispatch(showToast({
                type: 'success',
                title: "You're All Booked! 🎉",
                description: 'Your reservation has been confirmed successfully. We look forward to hosting you!'
            }))
            navigate("/my-bookings")

        }
        catch(error) {
            dispatch(showToast({
                type: 'error',
                title: 'Booking Failed',
                description: "Hmm, we couldn't complete your booking at this time. Please try again in a moment."
            }))
        }
    }





    if( isLoadingHotel || isLoadingRoom ) {
        return (
            <Loading description='Preparing your booking details...' />
        )
    }


    return (
        <main className={ styles.container }>
            <section className={ styles.bookingStepperWrapper }>
                <BookingFlowStepper />
            </section>

            <section className={ styles.checkout }>            
                <section className={ styles.checkout__paymentColumn }>
                    <form onSubmit={ handleSubmitBooking }>
                        <article className={ styles.formControlsContainer }>
                            <h3>Who's checking in?</h3>
                            <p className={ styles.nameRequirement }>Guest names must match the valid ID which will be used at check-in.</p>

                            <article className={ styles.inputContainer }>
                                <input id="firstName" name="firstName" type="text" placeholder='First name' required onChange={(e) => setFirstName(e.target.value)} value={ firstName } />
                            </article>


                            <article className={ styles.inputContainer }>
                                <input id="lastName" name="lastName" type="text" placeholder='Last name' required onChange={(e) => setLastName(e.target.value)} value={ lastName } />
                            </article>


                            <article className={ styles.inputContainer }>
                                <input id="email" name="email" type="email" placeholder='E-mail' required onChange={(e) => setEmail(e.target.value)} value={ email }  />
                            </article>


                            <article className={ styles.inputContainerFlex }>
                                <div className={ styles.phoneRegionContainer }>
                                    <input id="countryCode" name="countryCode" type="text" placeholder='Country code' required className={ styles.phoneRegionInput } onChange={(e) => setCountryCode(e.target.value)} value={ countryCode } />
                                </div>

                                <div className={ styles.phoneNumberContainer }>
                                    <input id="phoneNumber" name="phoneNumber" type="text" placeholder='Phone number' required className={ styles.phoneNumberInput } onChange={(e) => setPhoneNumber(e.target.value)} value={ phoneNumber } />
                                </div>
                            </article>


                            <article className={ styles.notificationsContainer }>
                                <input type='checkbox' className={ styles.checkBox } />
                                <p>Get emails about deals, offers, and other info from Hotels.com. You can opt out anytime.</p>
                            </article>


                            <h3>Payment details</h3>

                            <article className={ styles.inputContainer }>
                                <input id="cardHolderName" name="cardHolderName" type="text" placeholder='Cardholder name' required onChange={(e) => setCardHolderName(e.target.value)} value={ cardHolderName } />
                            </article>


                            <article className={ styles.inputContainer }>
                                <input id="cardNumber" name="cardNumber" type="text" placeholder='Card number' required onChange={(e) => setCardNumber(e.target.value)} value={ cardNumber } />
                            </article>


                            <article className={ styles.inputContainerFlex }>
                                <div className={ styles.phoneRegionContainer }>
                                    <input id="expiryDate" name="expiryDate" type="text" placeholder='Expiry date' required className={ styles.phoneRegionInput } onChange={(e) => setExpiryDate(e.target.value)} value={ expiryDate } />
                                </div>

                                <div className={ styles.phoneNumberContainer }>
                                    <input id="securityCode" name="securityCode" type="text" placeholder='CVV/CVC' required className={ styles.phoneNumberInput } onChange={(e) => setSecurityCode(e.target.value)} value={ securityCode } />
                                </div>
                            </article>


                            <article className={ styles.notificationsContainer }>
                                <input type='checkbox' className={ styles.checkBox } />
                                <p>Save this card for future use.</p>
                            </article>


                            <article className={ styles.inputContainer }>
                                <h3>Special requests (optional)</h3>
                                <p>The property will do its best, but cannot guarantee to fulfill all requests.</p>
                                <textarea id="specialRequests" name="specialRequests" placeholder='Additional requests' onChange={(e) => setSpecialRequests(e.target.value)} value={ specialRequests }></textarea>
                            </article>


                            <article className={ styles.couponContainer }>
                                <div className={ styles.couponIntro }>
                                    <p onClick={() => setShowCouponForm( true )}>
                                        Use a coupon or promotion code
                                    </p>
                                </div>

                                { showCouponForm &&
                                    <div className={ styles.couponControls }>
                                        <X className={ styles.closeIcon } onClick={() => setShowCouponForm( false )}/>
                                        <input id="couponCode" name="couponCode" type="text" placeholder='Coupon code' onChange={(e) => setCouponCode(e.target.value)} value={ couponCode }/>
                                        <button type="button">Apply</button>
                                    </div>
                                }
                            </article>
                        </article>


                        <article className={ styles.termsAndConditions }>
                            <p>
                                By clicking the button below, I confirm that I have read and understood the Privacy Statement
                                and that I accept the Terms of Service
                            </p>
                        </article>


                        <article className={ styles.submitBtnContainer }>
                            <button type="submit" disabled={ isSubmittingBooking }>
                                {
                                    isSubmittingBooking ?
                                        <LoadingSpinner />
                                        :
                                        <p>Complete booking</p>
                                }
                            </button>
                        </article>
                    </form>
                </section>



                <section className={ styles.checkout__bookingConfirmation }>
                    <article className={ styles.hotelInfoSummary }>
                        <div className={ styles.coverImages }>
                            <img src={ selectedHotel?.coverImageURL } />
                        </div>

                        <div className={ styles.hotelDetail }>
                            <h3>{ selectedHotel?.hotelName }</h3>
                            <div className={ styles.roomDetail }>
                                <p className={ styles.roomTypeText }>{ selectedRoom?.roomType }</p> |
                                <p>{ reservationDetails.adultGuests } adult(s)</p> |
                                <p>{ reservationDetails.childGuests } children</p> |
                                <p>{ reservationDetails.numberOfRooms } room(s)</p>
                            </div>
                        </div>


                        <div className={ styles.hotelDetail }>
                            <p>{ selectedHotel?.streetAddress }, { selectedHotel?.city }</p>
                        </div>

                        <div className={ styles.hotelDetail }>
                            <ReviewSummary reviewSummary={{ averageRating: selectedHotel?.averageRating!, reviewCount: selectedHotel?.reviewCount! }} />
                        </div>

                        <div className={ styles.lengthOfStay }>
                            <p className={ styles.tripDuration }>
                                {formatTripDatesAndCalculateNumberOfNights( reservationDetails.startDate, reservationDetails.endDate )}
                            </p>
                        </div>


                        <div className={ styles.featureHighlights }>
                            <h3>Property highlights</h3>
                            <div className={ styles.highlightsContainer }>
                                {
                                    selectedHotel?.amenities.slice(0, 8).map((feature, index) => (
                                        <div className={ styles.featureItem } key={ index }>
                                            <p>{ feature }</p>
                                        </div>
                                    ))
                                }
                            </div>
                        </div>
                    </article>


                    <article className={ styles.goodTaste }>
                        <div className={ styles.tasteItem }>
                            <div className={ styles.iconContainer }>
                                <Check />
                            </div>

                            <p>You have good taste! Book now before someone else grabs it!</p>
                        </div>
                    </article>


                    <article className={ styles.priceDetails }>
                        <h3>Price details</h3>

                        <div className={ styles.priceItem }>
                            <p className={ styles.bookingSummary }>
                                <span>${ selectedRoom?.price }</span>
                                <span>x</span>
                                <span>{ formatNumberOfRoomsText( numberOfRooms )}</span>
                                <span>x</span>
                                <span>{ calculateNumberOfNights( reservationDetails.startDate, reservationDetails.endDate)} { numbeOfNightsText }</span>
                            </p>
                            <p>${ totalBookingFee.totalBeforeTax }</p>
                        </div>

                        <div className={ styles.priceItem }>
                            <p>Taxes & fees</p>
                        </div>

                        <div className={ styles.taxItem }>
                            <p>15% VAT</p>
                            <p>${ totalBookingFee.vat }</p>
                        </div>

                        <div className={ styles.taxItem }>
                            <p>2.5% NHIL</p>
                            <p>${ totalBookingFee.nhil }</p>
                        </div>

                        <div className={ styles.taxItem }>
                            <p>2.5% GETFUND</p>
                            <p>${ totalBookingFee.nhil }</p>
                        </div>

                        <div className={ styles.taxItem }>
                            <p>Total Tax</p>
                            <p>${ totalBookingFee.totalTax }</p>
                        </div>
                        

                        <div className={ styles.priceItem }>
                            <p className={ styles.total }>SUM Total</p>
                            <p className={ styles.total }>${ totalBookingFee.total }</p>
                        </div>

                        <div className={ styles.priceItem }>
                            <p>Rates are quoted in USD ($).</p>
                        </div>

                        <div className={ `${ styles.priceItem } ${ styles.priceIncrementWarning }` }>
                            <TrendingUp />
                            <p>This price may increase if you book later</p>
                        </div>
                    </article>


                    <article className={ styles.cancellationPolicyAndInstructions }>
                        <div className={ styles.policyItem }>
                            <h3>Cancellation policy</h3>
                            <p className={ styles.refundableText }>Fully refundable before Wed, 24 Jun, 2026</p>
                            <ul>
                                {
                                    selectedRoom?.cancellationPolicy.map((policy, index) => (
                                        <li key={ index }>
                                            <Info size={ 15 } className={ styles.infoIcon }/>
                                            { policy }
                                        </li>
                                    ))
                                }
                            </ul>
                        </div>

                        <div className={ styles.policyItem }>
                            <h3>Special check-in instructions</h3>
                            <p>
                                { selectedHotel?.finePrint.slice(0, 700)}...                        
                            </p>
                        </div>
                    </article>
                </section>
            </section>
        </main>
    )
}



export default HotelCheckout