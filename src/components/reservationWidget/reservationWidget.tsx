import styles from './reservationWidget.module.scss'
import { MapPin, User, CalendarDays } from 'lucide-react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { useAppDispatch, useAppSelector } from '../../hooks/useStore'
import { initializeTripDates, initializeAdultGuests, initializeChildGuests, initializeRooms } from '../../store/features/reservationSlice/reservation.thunks'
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
         selectIntendedStartDate, 
         selectIntendedEndDate,
         selectIntendedAdultTravellers,
         selectIntendedChildTravellers, 
         selectIntendedNumberOfRooms 
        } from '../../store/features/reservationSlice/reservation.selectors'

import LocationSuggestions from '../locationSuggestions/locationSuggestions'
import DayPickerComponent from '../dayPicker/dayPicker'
import TravellersMenu from '../travellersMenu/travellersMenu'
import { formatTripDates } from '../../utils/formatTripDates'
import { storeIntendedTripDates, 
         storeNumberOfAdultGuests, 
         storeNumberOfChildGuests, 
         storeNumberOfRooms
        } from '../../utils/persistReservationDetails'














const ReservationWidget = () => {


    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    const showLocationSuggestions = useAppSelector( selectOpenLocationSuggestions )
    const showDayPicker = useAppSelector( selectOpenDayPicker )
    const showTravellersMenu = useAppSelector( selectOpenTravellersMenu )
    const searchDestination = useAppSelector( selectSearchDestination )
    const intendedStartDate = useAppSelector( selectIntendedStartDate )
    const intendedEndDate = useAppSelector( selectIntendedEndDate )
    const intendedChildTravellers = useAppSelector( selectIntendedChildTravellers )
    const intendedAdultTravellers = useAppSelector( selectIntendedAdultTravellers )
    const intendedRooms = useAppSelector( selectIntendedNumberOfRooms )



    // initialize reservation details 
    useEffect(() => {
        if( intendedStartDate && intendedEndDate ) {
            return
        }

        dispatch(initializeTripDates())

    }, [ dispatch, intendedStartDate, intendedEndDate ])


    useEffect(() => {
        dispatch(initializeAdultGuests())
        dispatch(initializeChildGuests())
        dispatch(initializeRooms())
    },[])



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


        if( intendedAdultTravellers === 1 ) {
            adultTravellersText = 'adult'
        }

        if( intendedChildTravellers === 1 ) {
            childTravellersText = 'child'
        }

        if( intendedRooms === 1 ) {
            roomsText = 'room'
        }

        let renderedText = `${ intendedRooms } ${ roomsText }, ${ intendedAdultTravellers } ${ adultTravellersText }, ${ intendedChildTravellers } ${ childTravellersText }`
        return renderedText
    }


    const submitHotelPreferences = (event: any) => {
        event.preventDefault()
        dispatch(closeReservationControls())

        if(!searchDestination) {
            alert("Enter a destination to start searching...")
            return
        }

        // persist reservation details in local storage
        storeIntendedTripDates( intendedStartDate, intendedEndDate )
        storeNumberOfAdultGuests( intendedAdultTravellers )
        storeNumberOfChildGuests( intendedChildTravellers )
        storeNumberOfRooms( intendedRooms )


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
                        type="text"
                        placeholder="Check in - Check out"                        
                        className={ styles.reservation__options } 
                        onClick={ displayDatePicker } 
                        value={renderedTripDates(intendedStartDate, intendedEndDate)}
                     />
                    <CalendarDays className={ styles.reservation__icon } />
                </section>

                <section className={ styles.reservation__wrapper }>
                    <input 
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