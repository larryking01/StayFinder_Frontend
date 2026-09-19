import type { DateRange } from "@daypicker/react"



interface ReservationState {
    // component controls. 
    openLocationSuggestions: boolean,
    openDayPicker: boolean,
    openTravellersMenu: boolean,

    // component data
    searchDestination: string,
    // intendedTripDates: DateRange | undefined,
    intendedStartDate: Date | undefined,
    intendedEndDate: Date | undefined,
    intendedChildTravellers: number,
    intendedAdultTravellers: number,
    intendedNumberOfRooms: number
}



export const reservationInitialState: ReservationState = {
    // component controls
    openLocationSuggestions: false,
    openDayPicker: false,
    openTravellersMenu: false,

    // component data
    searchDestination: "",
    intendedStartDate: undefined,
    intendedEndDate: undefined,
    intendedChildTravellers: 0,
    intendedAdultTravellers: 1,
    intendedNumberOfRooms: 1
}