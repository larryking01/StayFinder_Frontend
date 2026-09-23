import styles from './travellersMenu.module.scss'
import { useAppDispatch, useAppSelector } from '../../hooks/useStore'
import { 
        increaseAdultGuests, decreaseAdultGuests,
        increaseChildGuests, decreaseChildGuests,
        increaseRooms, decreaseRooms, toggleOpenTravellersMenu         
        } from '../../store/features/reservationSlice/reservation.slice'

import { selectAdultGuests, selectChildGuests, 
         selectNumberOfRooms } from '../../store/features/reservationSlice/reservation.selectors'










const TravellersMenu = () => {


    const dispatch = useAppDispatch()
    const childGuests = useAppSelector( selectChildGuests )
    const adultGuests = useAppSelector( selectAdultGuests )
    const numberOfRooms = useAppSelector( selectNumberOfRooms )


    const handleCloseTravellersMenu = () => {
        dispatch(toggleOpenTravellersMenu())
    }

    const handleChildTravellerIncrement = () => {
        dispatch(increaseChildGuests())
    }

    const handleChildTravellerDecrement = () => {
        dispatch(decreaseChildGuests())
    }

    const handleAdultTravellerIncrement = () => {
        dispatch(increaseAdultGuests())
    }

    const handleAdultTravellerDecrement = () => {
        dispatch(decreaseAdultGuests())
    }

    const handleRoomsIncrement = () => {
        dispatch(increaseRooms())
    }

    const handleRoomsDecrement = () => {
        dispatch(decreaseRooms())
    }






    return (
        <main className={ styles.travellersMenu }>
            <section className={ styles.travellersMenu__wrapper }>
                <article className={ styles.travellerItem }>
                    <h3>Adults</h3>
                    <div className={ styles.controls }>
                        <button onClick={ handleAdultTravellerDecrement }>-</button>
                        <p>{ adultGuests }</p>
                        <button onClick={ handleAdultTravellerIncrement }>+</button>
                    </div>
                </article>


                <article className={ styles.travellerItem }>
                    <h3>Children</h3>
                    <div className={ styles.controls }>
                        <button onClick={ handleChildTravellerDecrement }>-</button>
                        <p>{ childGuests }</p>
                        <button onClick={ handleChildTravellerIncrement }>+</button>
                    </div>
                </article>


                <article className={ styles.travellerItem }>
                    <h3>Rooms</h3>
                    <div className={ styles.controls }>
                        <button onClick={ handleRoomsDecrement }>-</button>
                        <p>{ numberOfRooms }</p>
                        <button onClick={ handleRoomsIncrement }>+</button>
                    </div>
                </article>


                <article className={ styles.submitBtn }>
                    <button type="button" onClick={ handleCloseTravellersMenu }>Done</button>
                </article>
            </section>
        </main>
    )
}





export default TravellersMenu