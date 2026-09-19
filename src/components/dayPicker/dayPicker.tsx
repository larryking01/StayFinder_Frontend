import styles from './dayPicker.module.scss'
import { useState } from 'react'
import { DayPicker } from '@daypicker/react'
import type { DateRange } from '@daypicker/react'
import '@daypicker/react/style.css'
import './dayPicker.scss'   // override some default daypicker styling.
import useMediaQuery from '../../hooks/useMediaQuery'
import { setIntendedStartDate, setIntendedEndDate } from '../../store/features/reservationSlice/reservation.slice'
import { useAppDispatch, useAppSelector } from '../../hooks/useStore'
import { selectIntendedStartDate, selectIntendedEndDate } from '../../store/features/reservationSlice/reservation.selectors'
import { formatTripDatesAndCalculateNumberOfNights } from '../../utils/formatTripDatesAndCalculateNumberOfNights'
import { storeIntendedTripDates } from '../../utils/persistReservationDetails'








const DayPickerComponent = () => {

    const [ selectedDate, setSelectedDate ] = useState<DateRange | undefined>()
    const isMobile = useMediaQuery("(max-width: 973px)")
    const dispatch = useAppDispatch()
    const intendedStartDate = useAppSelector( selectIntendedStartDate )
    const intendedEndDate = useAppSelector( selectIntendedEndDate )


    const handleSelectedDate = (value: DateRange | undefined) => {
        setSelectedDate( value )
        dispatch(setIntendedStartDate( value?.from ))
        dispatch(setIntendedEndDate(value?.to))
        storeIntendedTripDates(value?.from, value?.to)
    }   


    // const renderedTripDates = intendedTripDates ? 
    //     formatTripDatesAndCalculateNumberOfNights(intendedTripDates.from, intendedTripDates.to)      
    //     :
    //     ''

    const renderedTripDates = (startDate: Date | undefined, endDate: Date | undefined) => {
        return formatTripDatesAndCalculateNumberOfNights( startDate, endDate )
    }


    return (
        <main className={ styles.dayPicker }>
            <DayPicker 
                animate
                fixedWeeks
                selected={ selectedDate }
                onSelect={ handleSelectedDate }
                mode="range"
                navLayout="around"
                numberOfMonths={ isMobile ? 1 : 2 }
                captionLayout="label"
                footer={renderedTripDates( intendedStartDate, intendedEndDate )}
            />
        </main>
    )
}



export default DayPickerComponent