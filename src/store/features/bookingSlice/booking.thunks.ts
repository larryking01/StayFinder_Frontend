import { createAsyncThunk } from "@reduxjs/toolkit";
import type { Booking, PaystackInitializationPayload } from "../../../types/booking.type";
import { authenticatedAxios } from "../../../api/axios.auth.instance";
import { isAxiosError } from "axios";
import { publicAxios } from "../../../api/axios.public.instance";








export const addNewBooking = createAsyncThunk('bookings/addNewBooking', async (bookingPayload: Booking, { rejectWithValue }) => {
    const endpoint = '/bookings/add-new'

    try {
        const response = await authenticatedAxios.post(endpoint, bookingPayload)
        return response.data.data[0]
    }
    catch( error ) {
        if(isAxiosError(error)) {
            console.error("ADD/NEW/BOOKING axios error: ", error)
            if(error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
                return rejectWithValue("The server is taking longer than expected to respond. Please try again in a moment.")
            }

            return rejectWithValue("We could not establish a connection to the server. Please try again in a few minutes.")
        }

        return rejectWithValue("An unexpected error occurred")
    }
})



export const fetchUserBookings = createAsyncThunk('bookings/fetchUserBookings', async (userId: string, { rejectWithValue }) => {
    const endpoint = `/bookings/find-by-user/${ userId }`

    try {
        const response = await authenticatedAxios.get(endpoint)
        return response.data.data
    }
    catch( error ) {
        if(isAxiosError(error)) {
            console.error("FETCH/USER/BOOKINGS axios error: ", error)
            if(error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
                return rejectWithValue("The server is taking longer than expected to respond. Please try again in a moment.")
            }

            return rejectWithValue("We could not establish a connection to the server. Please try again in a few minutes.")
        }

        return rejectWithValue("An unexpected error occurred")
    }
})



export const findBookingById = createAsyncThunk('bookings/findBookingById', async (bookingId: string, { rejectWithValue }) => {
    const endpoint = `/bookings/find-by-id/${ bookingId }`

    try {
        const response = await authenticatedAxios.get(endpoint)
        return response.data.data[0]
    }
    catch( error ) {
        if(isAxiosError(error)) {
            console.error("FETCH/BOOKING/BYID axios error: ", error)
            if(error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
                return rejectWithValue("The server is taking longer than expected to respond. Please try again in a moment.")
            }

            return rejectWithValue("We could not establish a connection to the server. Please try again in a few minutes.")
        }

        return rejectWithValue("An unexpected error occurred")
    }
})



export const cancelBooking = createAsyncThunk('bookings/cancelBooking', async (bookingId: string, { rejectWithValue }) => {
    const endpoint = `/bookings/cancel/${ bookingId }`

    try {
        const response = await authenticatedAxios.patch(endpoint)
        return response.data.data[0]
    }
    catch( error ) {
        if(isAxiosError(error)) {
            console.error("CANCEL/BOOKING axios error: ", error)
            if(error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
                return rejectWithValue("The server is taking longer than expected to respond. Please try again in a moment.")
            }

            return rejectWithValue("We could not establish a connection to the server. Please try again in a few minutes.")
        }

        return rejectWithValue("An unexpected error occurred")
    }
})



export const deleteBooking = createAsyncThunk('bookings/deleteBooking', async (bookingId: string, { rejectWithValue }) => {
    const endpoint = `/bookings/delete/${ bookingId }`

    try {
        const response = await authenticatedAxios.delete(endpoint)
        return response.data.data[0]
    }
    catch( error ) {
        if(isAxiosError(error)) {
            console.error("DELETE/BOOKING axios error: ", error)
            if(error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
                return rejectWithValue("The server is taking longer than expected to respond. Please try again in a moment.")
            }

            return rejectWithValue("We could not establish a connection to the server. Please try again in a few minutes.")
        }

        return rejectWithValue("An unexpected error occurred")
    }
})



export const deleteAllBookings = createAsyncThunk('bookings/deleteAllBookings', async (userId: string, { rejectWithValue }) => {
    const endpoint = `/bookings/delete-all/${ userId }`

    try {
        const response = await authenticatedAxios.delete(endpoint)
        return response.data.data
    }
    catch( error ) {
        if(isAxiosError(error)) {
            console.error("DELETE/ALL/BOOKINGS axios error: ", error)
            if(error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
                return rejectWithValue("The server is taking longer than expected to respond. Please try again in a moment.")
            }
            
            return rejectWithValue("We could not establish a connection to the server. Please try again in a few minutes.")
        }

        return rejectWithValue("An unexpected error occurred")
    }
})



export const payBookingFee = createAsyncThunk('bookings/payBookingFee', async (initializePaystackPayload: PaystackInitializationPayload, { rejectWithValue }) => {
    const endpoint = '/payments/initialize'

    try {
        const response = await publicAxios.post(endpoint, initializePaystackPayload, {
            headers: {
                'Content-Type': 'application/json'
            }
        })
        return response.data.data
    }
    catch(error) {
        if(isAxiosError(error)) {
            console.error("INITIALIZE/PAYSTACK AXIOS ERROR: ", error)
            if(error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
                return rejectWithValue("The server is taking longer than expected to respond. Please try again in a moment.")
            }
            
            return rejectWithValue("We could not establish a connection to the server. Please try again in a few minutes.")
        }

        return rejectWithValue("An unexpected error occurred. Try again later.")
    }
})



export const verifyBookingPayment = createAsyncThunk('bookings/verifyBookingPayment', async (reference: string, { rejectWithValue }) => {
    const endpoint = `/payments/verify/${ reference }`

    try {
        const response = await publicAxios.get(endpoint, {
            headers: {
                'Content-Type': 'application/json'
            }
        })

        return response.data
    }
    catch(error) {
        if(isAxiosError(error)) {
            console.error("VERIFY TRANSACTION/PAYSTACK AXIOS ERROR: ", error)
            if(error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
                return rejectWithValue("The server is taking longer than expected to respond. Please try again in a moment.")
            }
            
            return rejectWithValue("We could not establish a connection to the server. Please try again in a few minutes.")
        }

        return rejectWithValue("An unexpected error occurred. Try again later.")
    }
})



export const confirmUserBooking = createAsyncThunk('bookings/confirmUserBooking', async (reference: string, { rejectWithValue }) => {
    const endpoint = `/bookings/confirm/${ reference }`

    try {
        const response = await authenticatedAxios.patch(endpoint) 
        return response.data
    }
    catch( error ) {
        if(isAxiosError(error)) {
            console.error("CONFIRM BOOKING AXIOS ERROR: ", error)
            if(error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
                return rejectWithValue("The server is taking longer than expected to respond. Please try again in a moment.")
            }
            
            return rejectWithValue("We could not establish a connection to the server. Please try again in a few minutes.")
        }

        return rejectWithValue("An unexpected error occurred")
    }
})