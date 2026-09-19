import { createAsyncThunk } from "@reduxjs/toolkit";
import { publicAxios } from "../../../api/axios.public.instance";
import { isAxiosError } from "axios";









export const fetchRooms = createAsyncThunk('rooms/fetchRooms', async(_, { rejectWithValue }) => {

    let endpoint = '/rooms/all-rooms'

    try {
        let response = await publicAxios.get(endpoint)
        return response.data.data
    }
    catch(error) {
        if(isAxiosError(error)) {
            console.error("FETCH/ROOMS AXIOS ERROR: ", error)
            if(error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
                return rejectWithValue("The server is taking longer than expected to respond. Please try again in a moment.")
            }

            return rejectWithValue("We could not establish a connection to the server. Please try again in a few minutes.")
        }

        return rejectWithValue("An unexpected error occurred")
    }

})



export const fetchRoomsByHotelId = createAsyncThunk('rooms/fetchHotelRooms', async(hotelId: string, { rejectWithValue }) => {

    let endpoint = `/rooms/find-by-hotel/${ hotelId }`

    try {
        let response = await publicAxios.get(endpoint)
        return response.data.data
    }
    catch(error) {
        if(isAxiosError(error)) {
            console.error("FETCH/HOTEL ROOMS AXIOS ERROR: ", error)
            if(error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
                return rejectWithValue("The server is taking longer than expected to respond. Please try again in a moment.")
            }

            return rejectWithValue("We could not establish a connection to the server. Please try again in a few minutes.")
        }

        return rejectWithValue("An unexpected error occurred")
    }

})



export const fetchRoomById = createAsyncThunk('rooms/fetchRoomById', async(roomId: string, { rejectWithValue }) => {

    let endpoint = `/rooms/find-by-id/${ roomId }`

    try {
        let response = await publicAxios.get(endpoint)
        return response.data.data[0]
    }
    catch(error) {
        if(isAxiosError(error)) {
            console.error("FETCH/SELECTED ROOM AXIOS ERROR: ", error)
            if(error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
                return rejectWithValue("The server is taking longer than expected to respond. Please try again in a moment.")
            }
            
            return rejectWithValue("We could not establish a connection to the server. Please try again in a few minutes.")
        }

        return rejectWithValue("An unexpected error occurred")
    }

})
