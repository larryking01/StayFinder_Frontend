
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


export const storeSearchDestination = (destination: string) => {
    localStorage.setItem("searchDestination", destination)
}


export const getStoredDestination = () => {
    const destination = localStorage.getItem("searchDestination")
    return destination
}