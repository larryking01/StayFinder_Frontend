import styles from './myBookings.module.scss'
import BookingCard from '../../../components/bookingCard/bookingCard'
import Empty from '../../../components/empty/empty'
import { useAppSelector, useAppDispatch } from '../../../hooks/useStore'
import { useEffect } from 'react'
import { selectCurrentUser } from '../../../store/features/userSlice/user.selectors'
import { fetchUserBookings } from '../../../store/features/bookingSlice/booking.thunks'
import { selectUserBookings, selectIsLoadingBookings } from '../../../store/features/bookingSlice/booking.selectors'
import Loading from '../../../components/loading/loading'











const MyBookings = () => {



    const dispatch = useAppDispatch()
    const authenticatedUser = useAppSelector(selectCurrentUser)
    const isLoading = useAppSelector( selectIsLoadingBookings )
    const bookedHotels = useAppSelector( selectUserBookings )



    // Fetches the authenticated user's bookings if a user is logged in.
    useEffect(() => {
        if(!authenticatedUser) return 
        dispatch(fetchUserBookings( authenticatedUser.id ))

    }, [ dispatch ])



    if( isLoading ) {
        return (
            <Loading description='Loading your reservations...' />
        )
    }


    return (
        <main className={ styles.bookings }>
            <section className={ styles.bookings__title }>
                <h3>Upcoming bookings</h3>
            </section>

            <section className={ styles.bookings__list }>
                {
                    bookedHotels.length > 0 ?
                    bookedHotels.map( booking => <BookingCard key={ booking.id } booking={ booking } /> )
                    :
                    <Empty emptyCardInfo={{
                        title: 'No bookings to show',
                        content: "You don't have any upcoming stays yet. Start exploring and find the perfect place for your next trip."
                    }} />
                }
            </section>
        </main>
    )
}



export default MyBookings