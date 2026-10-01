export const calculateNumberOfNights = (startDate: Date | undefined, endDate: Date | undefined) => {
    if(!startDate || !endDate ) {
        return
    }

    const millisecondsPerDay = 1000 * 60 * 60 * 24 
    const differenceInMilliseconds = endDate.getTime() - startDate.getTime()

    // guard against case where end date comes before the start date
    if( differenceInMilliseconds < 0 ) {
        return
    }

    const numberOfNights = differenceInMilliseconds / millisecondsPerDay
    return numberOfNights
}
