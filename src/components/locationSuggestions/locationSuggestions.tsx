import styles from './locationSuggestions.module.scss'
import { MapPin } from 'lucide-react'
import { useAppDispatch } from '../../hooks/useStore'
import { toggleOpenLocationSuggestions, setsearchDestination } from '../../store/features/reservationSlice/reservation.slice'
import { storeSearchDestination } from '../../utils/persistReservationDetails'
import { locationSuggestions } from '../../data/locationSuggestions'












const LocationSuggestions = () => {


    const dispatch = useAppDispatch()


    const handleSetsearchDestination = (suggestionName: string) => {
        dispatch(setsearchDestination( suggestionName ))
        storeSearchDestination(suggestionName)
        dispatch(toggleOpenLocationSuggestions())    
    }



    return (
        <main className={ styles.locationSuggestions }>
            {
                locationSuggestions.map((suggestion, index) => (
                    <section className={ styles.locationSuggestions__locationItem } key={ index } onClick={() => handleSetsearchDestination( suggestion.name )}>
                        <MapPin size={ 20 }  className={ styles.icon }/>
                        <div className={ styles.location }>
                            <h3>{ suggestion?.name }</h3>
                            <p>{ suggestion?.location }</p>
                        </div>
                    </section>
                ))
            }
        </main>
    )
}





export default LocationSuggestions