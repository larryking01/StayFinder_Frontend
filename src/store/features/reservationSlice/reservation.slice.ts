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
        setIntendedStartDate(state, action: PayloadAction<Date | undefined>) {
            let selectedStartDate = action.payload 
            state.intendedStartDate = selectedStartDate
        },
        setIntendedEndDate(state, action: PayloadAction<Date | undefined>) {
            let selectedEndDate = action.payload 
            state.intendedEndDate = selectedEndDate
        },
        setNumberOfChildGuests(state, action: PayloadAction<number>) {
            state.intendedChildTravellers = action.payload
        },
        incrementIntendedNumberOfChildTravellers(state) {
            state.intendedChildTravellers++ 
        },
        decrementIntendedNumberOfChildTravellers(state) {
            let childTravellers = state.intendedChildTravellers 
            if(childTravellers === 0) {
                return
            }

            state.intendedChildTravellers--
        },
        setNumberOfAdultGuests(state, action: PayloadAction<number>) {
            state.intendedAdultTravellers = action.payload
        },
        incrementIntendedNumberOfAdultTravellers(state) {
            state.intendedAdultTravellers++
        },
        decrementIntendedNumberOfAdultTravellers(state) {
            let adultTravellers = state.intendedAdultTravellers 
            if(adultTravellers === 1) {
                return
            }

            state.intendedAdultTravellers--
        },
        setNumberOfRooms(state, action: PayloadAction<number>) {
            state.intendedNumberOfRooms = action.payload
        },
        incrementIntendedNumberOfRooms(state) {
            state.intendedNumberOfRooms++
        },
        decrementIntendedNumberOfRooms(state) {
            let numberOfRooms = state.intendedNumberOfRooms 
            if(numberOfRooms === 1) {
                return
            }

            state.intendedNumberOfRooms--
        },

    }
})








export const { 
                toggleOpenLocationSuggestions, 
                toggleOpenDayPicker, 
                toggleOpenTravellersMenu, 
                closeReservationControls,
                setsearchDestination,
                setIntendedStartDate,
                setIntendedEndDate,
                setNumberOfAdultGuests,
                setNumberOfChildGuests,
                setNumberOfRooms,
                incrementIntendedNumberOfChildTravellers,
                decrementIntendedNumberOfChildTravellers,
                incrementIntendedNumberOfAdultTravellers,
                decrementIntendedNumberOfAdultTravellers,
                incrementIntendedNumberOfRooms,
                decrementIntendedNumberOfRooms
                
             } = reservationSlice.actions

export default reservationSlice.reducer