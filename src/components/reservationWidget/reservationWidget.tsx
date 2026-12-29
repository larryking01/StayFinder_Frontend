import styles from './reservationWidget.module.scss'
import { MapPin, User, CalendarDays } from 'lucide-react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { useAppDispatch, useAppSelector } from '../../hooks/useStore'
import { initializeTripDates, initializeAdultGuests, initializeChildGuests, initializeRooms, initializeSearchDestination } from '../../store/features/reservationSlice/reservation.thunks'
import { 
         toggleOpenDayPicker, 
         toggleOpenLocationSuggestions, 
         toggleOpenTravellersMenu, 
         closeReservationControls,
         setsearchDestination
        } from '../../store/features/reservationSlice/reservation.slice'

import { 
         selectOpenDayPicker, 
         selectOpenLocationSuggestions, 
         selectOpenTravellersMenu,
         selectSearchDestination, 
         selectStartDate, 
         selectEndDate,
         selectAdultGuests,
         selectChildGuests, 
         selectNumberOfRooms 
        } from '../../store/features/reservationSlice/reservation.selectors'

import LocationSuggestions from '../locationSuggestions/locationSuggestions'
import DayPickerComponent from '../dayPicker/dayPicker'
import TravellersMenu from '../travellersMenu/travellersMenu'
import { formatTripDates } from '../../utils/formatTripDates'
import { storeTripDates, 
         storeNumberOfAdultGuests, 
         storeNumberOfChildGuests, 
         storeNumberOfRooms,
         storeSearchDestination
        } from '../../utils/persistReservationDetails'

import { showToast } from '../../store/features/toastSlice/toast.slice'










const ReservationWidget = () => {


    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    const showLocationSuggestions = useAppSelector( selectOpenLocationSuggestions )
    const showDayPicker = useAppSelector( selectOpenDayPicker )
    const showTravellersMenu = useAppSelector( selectOpenTravellersMenu )
    const searchDestination = useAppSelector( selectSearchDestination )
    const startDate = useAppSelector( selectStartDate )
    const endDate = useAppSelector( selectEndDate )
    const childGuests = useAppSelector( selectChildGuests )
    const adultGuests = useAppSelector( selectAdultGuests )
    const numberOfRooms = useAppSelector( selectNumberOfRooms )




    // initialize reservation details 
    useEffect(() => {
        if( startDate && endDate ) {
            return
        }

        dispatch(initializeTripDates())

    }, [ dispatch, startDate, endDate ])


    // Initializes the search destination, adult guests, child guests, and room count in the Redux store when the component mounts.
    useEffect(() => {
        dispatch(initializeSearchDestination())
        dispatch(initializeAdultGuests())
        dispatch(initializeChildGuests())
        dispatch(initializeRooms())
    },[ dispatch ])



    const handleUpdateSearchTerm = (event: any) => {
        dispatch(setsearchDestination(event.target.value))
    }


    const displayLocationSuggestions = () => {
        dispatch(toggleOpenLocationSuggestions())
    }


    const displayDatePicker = () => {
        dispatch(toggleOpenDayPicker())
    }


    const displayTravellersMenu = () => {
        dispatch(toggleOpenTravellersMenu())
    }


    const renderedTripDates = (startDate: Date | undefined, endDate: Date | undefined) => {
        return formatTripDates(startDate, endDate)
    }


    const renderedTravellersAndRooms = () => {
        let adultTravellersText = 'adults'
        let childTravellersText = 'children'
        let roomsText = 'rooms'


        if( adultGuests === 1 ) {
            adultTravellersText = 'adult'
        }

        if( childGuests === 1 ) {
            childTravellersText = 'child'
        }

        if( numberOfRooms === 1 ) {
            roomsText = 'room'
        }

        const renderedText = `${ numberOfRooms } ${ roomsText }, ${ adultGuests } ${ adultTravellersText }, ${ childGuests } ${ childTravellersText }`
        return renderedText
    }


    const submitHotelPreferences = (event: any) => {
        event.preventDefault()
        dispatch(closeReservationControls())

        if(!searchDestination) {
            dispatch(showToast({
                type: 'info',
                title: 'Destination Required',
                description: 'Please enter a destination to start your hotel search.'
            }))
            return
        }

        // persist reservation details in local storage
        storeTripDates( startDate, endDate )
        storeNumberOfAdultGuests( adultGuests )
        storeNumberOfChildGuests( childGuests )
        storeNumberOfRooms( numberOfRooms )
        storeSearchDestination( searchDestination )


        // pass the intended destination to the query parameter
        const searchParams = new URLSearchParams({
            query: searchDestination
        })

        navigate(`/search-results?${searchParams.toString()}`)
    }

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    
    
    return (
        <main className={ styles.reservation }>
            <form onSubmit={ submitHotelPreferences } className={ styles.reservation__form }>
                <section className={ styles.reservation__wrapper }>
                    <input 
                        id="destination"
                        name="destination"
                        type="text" 
                        placeholder='Where to?' 
                        onClick={ displayLocationSuggestions } 
                        onChange={ handleUpdateSearchTerm }
                        value={ searchDestination! } 
                        required
                    />
                    <MapPin className={ styles.reservation__icon } />
                </section>

                <section className={ styles.reservation__wrapper}>
                    <input 
                        id="tripDates"
                        name="tripDates"
                        type="text"
                        placeholder="Check in - Check out"                        
                        className={ styles.reservation__options } 
                        onClick={ displayDatePicker } 
                        value={renderedTripDates(startDate, endDate)}
                     />
                    <CalendarDays className={ styles.reservation__icon } />
                </section>

                <section className={ styles.reservation__wrapper }>
                    <input 
                        id="guestsDistribution"
                        name="guestsDistribution"
                        type="text"
                        placeholder="Guests & rooms"                        
                        className={ styles.reservation__options } 
                        onClick={ displayTravellersMenu } 
                        value={renderedTravellersAndRooms()}
                    />
                    <User className={ styles.reservation__icon } />
                </section>

                <button type='submit' className={ styles.reservation__submitBtn }>Search</button>
            </form>

            { showLocationSuggestions && <LocationSuggestions /> }

            { showDayPicker && <DayPickerComponent /> }

            { showTravellersMenu && <TravellersMenu /> }

        </main>
    )
}


export default ReservationWidget