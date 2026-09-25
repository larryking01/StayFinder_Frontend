import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { reservationInitialState } from "./reservation.initialState";










const reservationSlice = createSlice({
    name: 'reservation',
    initialState: reservationInitialState,
    reducers: {
        toggleOpenLocationSuggestions(state) {
            state.openDayPicker = false
            state.openTravellersMenu = false
            state.openLocationSuggestions = !state.openLocationSuggestions
        },
        toggleOpenDayPicker(state) {
            state.openLocationSuggestions = false 
            state.openTravellersMenu = false 
            state.openDayPicker = !state.openDayPicker
        },
        toggleOpenTravellersMenu(state) {
            state.openDayPicker = false 
            state.openLocationSuggestions = false 
            state.openTravellersMenu = !state.openTravellersMenu
        },
        closeReservationControls(state) {
            state.openDayPicker = false 
            state.openLocationSuggestions = false 
            state.openTravellersMenu = false
        },
        setsearchDestination(state, action: PayloadAction<string>) {
            let selectedDestination = action.payload
            state.searchDestination = selectedDestination
        },
        setStartDate(state, action: PayloadAction<Date | undefined>) {
            let selectedStartDate = action.payload 
            console.log("set start date to ", selectedStartDate)
            state.startDate = selectedStartDate
        },
        setEndDate(state, action: PayloadAction<Date | undefined>) {
            let selectedEndDate = action.payload 
            state.endDate = selectedEndDate
        },
        setNumberOfChildGuests(state, action: PayloadAction<number>) {
            state.childGuests = action.payload
        },
        increaseChildGuests(state) {
            state.childGuests++ 
        },
        decreaseChildGuests(state) {
            let childGuests = state.childGuests 
            if(childGuests === 0) {
                return
            }

            state.childGuests--
        },
        setNumberOfAdultGuests(state, action: PayloadAction<number>) {
            state.adultGuests = action.payload
        },
        increaseAdultGuests(state) {
            state.adultGuests++
        },
        decreaseAdultGuests(state) {
            let adultGuests = state.adultGuests 
            if(adultGuests === 1) {
                return
            }

            state.adultGuests--
        },
        setNumberOfRooms(state, action: PayloadAction<number>) {
            state.numberOfRooms = action.payload
        },
        increaseRooms(state) {
            state.numberOfRooms++
        },
        decreaseRooms(state) {
            let numberOfRooms = state.numberOfRooms 
            if(numberOfRooms === 1) {
                return
            }

            state.numberOfRooms--
        }
    }
})








export const { 
                toggleOpenLocationSuggestions, 
                toggleOpenDayPicker, 
                toggleOpenTravellersMenu, 
                closeReservationControls,
                setsearchDestination,
                setStartDate,
                setEndDate,
                setNumberOfAdultGuests,
                setNumberOfChildGuests,
                setNumberOfRooms,
                increaseChildGuests,
                decreaseChildGuests,
                increaseAdultGuests,
                decreaseAdultGuests,
                increaseRooms,
                decreaseRooms
                
             } = reservationSlice.actions

export default reservationSlice.reducer