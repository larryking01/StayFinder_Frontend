import styles from './favouriteHotelCard.module.scss'
import { Bookmark } from 'lucide-react'
import { useNavigate } from 'react-router'
import { useAppDispatch } from '../../hooks/useStore'
import { updateSelectedHotel } from '../../store/features/hotelSlice/hotel.slice'
import { setsearchDestination } from '../../store/features/reservationSlice/reservation.slice'
import { storeSearchDestination } from '../../utils/persistReservationDetails'
import ReviewSummary from '../reviewSummary/reviewSummary'
import type { MouseEvent } from 'react'
import type { FavouriteHotelCardProps } from '../../types/componentProps/favouriteHotelCardProps'

const FavouriteHotelCard = ({ hotel, onRemove }: FavouriteHotelCardProps) => {
    const navigate = useNavigate()
    const dispatch = useAppDispatch()

    const handleNavigateToHotelInfo = () => {
        dispatch(updateSelectedHotel(hotel))
        dispatch(setsearchDestination(hotel.hotelName))
        storeSearchDestination(hotel.hotelName)
        navigate(`/${hotel.hotelName}/${hotel.id}`)
    }

    const handleRemove = (e: MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation()
        onRemove(hotel.id)
    }

    return (
        <article className={styles.favouriteHotelCard} onClick={handleNavigateToHotelInfo}>
            <section className={styles.favouriteHotelCard__coverImage}>
                <img src={hotel.coverImageURL} alt="" />
                <button
                    type="button"
                    className={styles.favouriteHotelCard__saveBtn}
                    onClick={handleRemove}
                    aria-label={`Remove ${hotel.hotelName} from your saves`}
                >
                    <Bookmark size={18} fill="currentColor" aria-hidden />
                </button>
            </section>

            <section className={styles.favouriteHotelCard__details}>
                <div className={styles.favouriteHotelCard__nameLocation}>
                    <h3>{hotel.hotelName}</h3>
                    <p>{hotel.city}, {hotel.country}</p>
                    <ReviewSummary
                        reviewSummary={{
                            averageRating: hotel.averageRating,
                            reviewCount: hotel.reviewCount,
                        }}
                    />
                </div>

                <p className={styles.favouriteHotelCard__price}>
                    GHS {hotel.priceRange} per night
                </p>
            </section>
        </article>
    )
}

export default FavouriteHotelCard