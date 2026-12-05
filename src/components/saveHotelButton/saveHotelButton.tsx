import styles from './saveHotelButton.module.scss'
import { Bookmark } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../hooks/useStore'
import { selectCurrentUser } from '../../store/features/userSlice/user.selectors'
import { isHotelFavourite, toggleFavouriteHotel } from '../../utils/favouriteStorage'
import { showToast } from '../../store/features/toastSlice/toast.slice'

type SaveHotelButtonProps = {
    hotelId: string
    hotelName: string
}

const SaveHotelButton = ({ hotelId, hotelName }: SaveHotelButtonProps) => {
    const dispatch = useAppDispatch()
    const user = useAppSelector(selectCurrentUser)
    const [isSaved, setIsSaved] = useState(false)

    useEffect(() => {
        if (!user) return
        setIsSaved(isHotelFavourite(user.id, hotelId))
    }, [user, hotelId])

    if (!user) {
        return null
    }

    const handleToggle = () => {
        const saved = toggleFavouriteHotel(user.id, hotelId)
        setIsSaved(saved)
        dispatch(
            showToast({
                type: 'success',
                title: saved ? 'Saved to your list' : 'Removed from saves',
                description: saved
                    ? `${hotelName} was added to Your saves.`
                    : `${hotelName} was removed from Your saves.`,
            }),
        )
    }

    return (
        <button
            type="button"
            className={`${styles.saveHotelButton} ${isSaved ? styles.saveHotelButtonSaved : ''}`}
            onClick={handleToggle}
            aria-pressed={isSaved}
        >
            <Bookmark size={18} fill={isSaved ? 'currentColor' : 'none'} aria-hidden />
            {isSaved ? 'Saved' : 'Save'}
        </button>
    )
}

export default SaveHotelButton