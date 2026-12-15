import type { Hotel } from '../hotel.type'

export interface FavouriteHotelCardProps {
    hotel: Hotel
    onRemove: (hotelId: string) => void
}