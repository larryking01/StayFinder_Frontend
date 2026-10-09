export const calculateNumberOfNights = (startDate: Date | undefined, endDate: Date | undefined) => {
    if(!startDate || !endDate ) {
        return 0
    }

    const millisecondsPerDay = 1000 * 60 * 60 * 24 
    const differenceInMilliseconds = endDate.getTime() - startDate.getTime()

    // Ensure end date is later than start date, rejecting same-day and earlier end dates.
    if( differenceInMilliseconds <= 0 ) {
        return 0
    }

    const numberOfNights = differenceInMilliseconds / millisecondsPerDay
    return numberOfNights
}
