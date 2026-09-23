import type { Rootstate } from "../../store";
import { createSelector } from "@reduxjs/toolkit";







export const selectOpenLocationSuggestions = (state: Rootstate) => state.reservation.openLocationSuggestions

export const selectOpenDayPicker = (state: Rootstate) => state.reservation.openDayPicker 

export const selectOpenTravellersMenu = (state: Rootstate) => state.reservation.openTravellersMenu

export const selectSearchDestination = (state: Rootstate) => state.reservation.searchDestination

export const selectStartDate = (state: Rootstate) => state.reservation.startDate 

export const selectEndDate = (state: Rootstate) => state.reservation.endDate 

export const selectChildGuests = (state: Rootstate) => state.reservation.childGuests

export const selectAdultGuests = (state: Rootstate) => state.reservation.adultGuests

export const selectNumberOfRooms = (state: Rootstate) => state.reservation.numberOfRooms

// use memoized selector to return aggregate reservation details to avoid unnecessary re-rendering inside component.
export const selectIntendedReservationDetails = createSelector(
    [
     selectSearchDestination, 
     selectStartDate, 
     selectEndDate,
     selectAdultGuests, 
     selectChildGuests, 
     selectNumberOfRooms
    ],
    ((searchDestination, startDate, endDate, adultGuests, childGuests, numberOfRooms) => {
        let reservationDetails = {
            searchDestination,
            startDate,
            endDate,
            adultGuests,
            childGuests,
            numberOfRooms
        }

        return reservationDetails
    })
)