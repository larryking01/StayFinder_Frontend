import type { Hotel } from '../hotel.model'

export interface FavouriteHotelCardProps {
    hotel: Hotel
    onRemove: (hotelId: string) => void
}