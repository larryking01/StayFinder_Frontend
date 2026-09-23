
export const storeSearchDestination = (destination: string) => {
    localStorage.setItem("searchDestination", destination)
}


export const getStoredDestination = () => {
    const destination = localStorage.getItem("searchDestination")
    return destination
}


export const storeIntendedTripDates = ( startDate: Date | undefined, endDate: Date | undefined ) => {
    if(!startDate || !endDate) {
        return
    }

    const startDateString = startDate.toString()
    const endDateString = endDate.toString()

    localStorage.setItem("intendedStartDate", startDateString)
    localStorage.setItem("intendedEndDate", endDateString)
}


export const getStoredStartDate = () => {
    const persistedStartDate = localStorage.getItem("intendedStartDate")

    if(!persistedStartDate) {
        return
    }
    
    return new Date(persistedStartDate)
}


export const getStoredEndDate = () => {
    const persistedEndDate = localStorage.getItem("intendedEndDate")

    if(!persistedEndDate) {
        return
    }

    return new Date(persistedEndDate)
}


export const storeNumberOfAdultGuests = (adultGuests: number) => {
    localStorage.setItem("numberOfAdultGuests", adultGuests.toString())
}


export const storeNumberOfChildGuests = (childGuests: number) => {
    localStorage.setItem("numberOfChildGuests", childGuests.toString())
}


export const storeNumberOfRooms = (numberOfRooms: number) => {
    localStorage.setItem("numberOfRooms", numberOfRooms.toString())
}


export const getStoredAdultGuests = () => {
    const storedAdultGuests = localStorage.getItem("numberOfAdultGuests")
    if(!storedAdultGuests) return 

    const adultGuests = Number(storedAdultGuests)
    if(Number.isNaN(adultGuests)) return

    return adultGuests
}


export const getStoredChildGuests = () => {
    const storedChildGuests = localStorage.getItem("numberOfChildGuests")
    if(!storedChildGuests) return 

    const childGuests = Number(storedChildGuests)
    if(Number.isNaN(childGuests)) return

    return childGuests
}


export const getStoredRooms = () => {
    const storedRooms = localStorage.getItem("numberOfRooms")
    if(!storedRooms) return 

    const rooms = Number(storedRooms)
    if(Number.isNaN(rooms)) return

    return rooms
}
