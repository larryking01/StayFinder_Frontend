import styles from './favouriteHotels.module.scss'
import { Link } from 'react-router'
import { useCallback, useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../../hooks/useStore'
import { selectCurrentUser } from '../../../store/features/userSlice/user.selectors'
import { fetchHotels } from '../../../store/features/hotelSlice/hotel.thunks'
import { showToast } from '../../../store/features/toastSlice/toast.slice'
import type { Hotel } from '../../../types/hotel.model'
import {
    loadFavouriteHotelIds,
    removeFavouriteHotel,
} from '../../../utils/favouriteStorage'
import FavouriteHotelCard from '../../../components/favouriteHotelCard/favouriteHotelCard'
import Empty from '../../../components/empty/empty'
import Loading from '../../../components/loading/loading'















const FavouriteHotels = () => {
    const dispatch = useAppDispatch()
    const user = useAppSelector(selectCurrentUser)

    const [savedHotels, setSavedHotels] = useState<Hotel[]>([])
    const [isLoading, setIsLoading] = useState(true)

    const syncSavedHotels = useCallback(async () => {
        if (!user) return

        setIsLoading(true)
        try {
            const favouriteIds = loadFavouriteHotelIds(user.id)
            if (favouriteIds.length === 0) {
                setSavedHotels([])
                return
            }

            const allHotels = (await dispatch(fetchHotels()).unwrap()) as Hotel[]
            const idSet = new Set(favouriteIds)
            const matched = allHotels.filter((hotel: Hotel) => idSet.has(hotel.id))

            const staleIds = favouriteIds.filter(
                (id) => !matched.some((hotel: Hotel) => hotel.id === id),
            )
            staleIds.forEach((id) => removeFavouriteHotel(user.id, id))

            setSavedHotels(matched)
        } catch {
            dispatch(
                showToast({
                    type: 'error',
                    title: 'Could not load saves',
                    description: 'Please try again in a moment.',
                }),
            )
            setSavedHotels([])
        } finally {
            setIsLoading(false)
        }
    }, [dispatch, user])

    useEffect(() => {
        void syncSavedHotels()
    }, [syncSavedHotels])

    const handleRemove = (hotelId: string) => {
        if (!user) return
        removeFavouriteHotel(user.id, hotelId)
        setSavedHotels((current) => current.filter((hotel) => hotel.id !== hotelId))
        dispatch(
            showToast({
                type: 'info',
                title: 'Removed from saves',
                description: 'This hotel was removed from Your saves.',
            }),
        )
    }

    if (isLoading) {
        return <Loading description="Loading your saved hotels..." />
    }

    return (
        <main className={styles.favourites}>
            <header className={styles.favourites__header}>
                <h1>Your saves</h1>
                <p>
                    Hotels you bookmark while browsing. Open a listing and tap <strong>Save</strong> to
                    add it here.
                </p>
            </header>

            {savedHotels.length > 0 ? (
                <>
                    <p className={styles.favourites__count}>
                        {savedHotels.length} saved {savedHotels.length === 1 ? 'hotel' : 'hotels'}
                    </p>
                    <section className={styles.favourites__grid} aria-label="Saved hotels">
                        {
                            savedHotels.map((hotel) => (
                                <FavouriteHotelCard
                                    key={hotel.id}
                                    hotel={hotel}
                                    onRemove={handleRemove}
                                />
                            ))
                        }
                    </section>
                </>
            ) : (
                <>
                    <Empty
                        emptyCardInfo={{
                            title: 'No saved hotels yet',
                            content:
                                'When you find a stay you like, save it from the hotel page and it will show up here.',
                        }}
                    />
                    <p className={styles.favourites__explore}>
                        <Link to="/">Explore hotels</Link>
                    </p>
                </>
            )}
        </main>
    )
}

export default FavouriteHotels