const favouritesKey = (userId: string) => `stayfinder_favourites_${userId}`

export const loadFavouriteHotelIds = (userId: string): string[] => {
    const stored = localStorage.getItem(favouritesKey(userId))
    if (!stored) return []

    try {
        const parsed: unknown = JSON.parse(stored)
        if (!Array.isArray(parsed)) return []
        return parsed.filter((id): id is string => typeof id === 'string')
    } catch {
        return []
    }
}

export const saveFavouriteHotelIds = (userId: string, hotelIds: string[]) => {
    localStorage.setItem(favouritesKey(userId), JSON.stringify(hotelIds))
}

export const isHotelFavourite = (userId: string, hotelId: string) =>
    loadFavouriteHotelIds(userId).includes(hotelId)

export const toggleFavouriteHotel = (userId: string, hotelId: string): boolean => {
    const current = loadFavouriteHotelIds(userId)
    const isSaved = current.includes(hotelId)
    const next = isSaved ? current.filter((id) => id !== hotelId) : [...current, hotelId]
    saveFavouriteHotelIds(userId, next)
    return !isSaved
}

export const removeFavouriteHotel = (userId: string, hotelId: string) => {
    saveFavouriteHotelIds(
        userId,
        loadFavouriteHotelIds(userId).filter((id) => id !== hotelId),
    )
}