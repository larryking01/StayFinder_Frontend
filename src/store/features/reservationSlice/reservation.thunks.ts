import { createAsyncThunk } from "@reduxjs/toolkit"
import { getStoredStartDate, 
         getStoredEndDate, 
         getStoredAdultGuests, 
         getStoredChildGuests, 
         getStoredRooms, 
         getStoredDestination
        } from "../../../utils/persistReservationDetails"

import { setStartDate, 
         setEndDate, 
         setNumberOfAdultGuests, 
         setNumberOfChildGuests, 
         setNumberOfRooms, 
         setsearchDestination
        } from "./reservation.slice"











export const initializeSearchDestination = createAsyncThunk("reservation/initializeSearchDestination", async (_, { dispatch }) => {

    const storedDestination = getStoredDestination()

    if (!storedDestination ) {
        return
    }

    dispatch(setsearchDestination(storedDestination))
})



export const initializeTripDates = createAsyncThunk("reservation/initializeTripDates", async (_, { dispatch }) => {

    const storedStartDate = getStoredStartDate()
    const storedEndDate = getStoredEndDate()

    if (!storedStartDate || !storedEndDate) {
        return
    }

    dispatch(setStartDate(storedStartDate))
    dispatch(setEndDate(storedEndDate))
})


export const initializeAdultGuests = createAsyncThunk("reservation/initializeAdultGuests", async (_, { dispatch }) => {

    const storedAdultGuests = getStoredAdultGuests()

    if (!storedAdultGuests ) {
        return
    }

    dispatch(setNumberOfAdultGuests(storedAdultGuests))
})


export const initializeChildGuests = createAsyncThunk("reservation/initializeChildGuests", async (_, { dispatch }) => {

    const storedChildGuests = getStoredChildGuests()

    if (!storedChildGuests ) {
        return
    }

    dispatch(setNumberOfChildGuests(storedChildGuests))
})


export const initializeRooms = createAsyncThunk("reservation/initializeRooms", async (_, { dispatch }) => {

    const storedRooms = getStoredRooms()

    if (!storedRooms ) {
        return
    }

    dispatch(setNumberOfRooms(storedRooms))
})