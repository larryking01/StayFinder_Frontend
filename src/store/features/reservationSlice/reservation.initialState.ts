interface ReservationState {
    // component controls. 
    openLocationSuggestions: boolean,
    openDayPicker: boolean,
    openTravellersMenu: boolean,

    // component data
    searchDestination: string,
    startDate: Date | undefined,
    endDate: Date | undefined,
    childGuests: number,
    adultGuests: number,
    numberOfRooms: number
}



export const reservationInitialState: ReservationState = {
    // component controls
    openLocationSuggestions: false,
    openDayPicker: false,
    openTravellersMenu: false,

    // component data
    searchDestination: "",
    startDate: undefined,
    endDate: undefined,
    childGuests: 0,
    adultGuests: 1,
    numberOfRooms: 1
}