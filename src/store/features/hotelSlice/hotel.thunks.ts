import { createAsyncThunk } from "@reduxjs/toolkit";
import { publicAxios } from "../../../api/axios.public.instance";
import { isAxiosError } from 'axios'









export const fetchHotels = createAsyncThunk('hotels/fetchHotels', async (_, { rejectWithValue } ) => {
    
    const endpoint = '/hotels/all-hotels'

    try {
        const response = await publicAxios.get(endpoint)
        return response.data.data
    }
    catch( error ) {
        if(isAxiosError(error)) {
            console.error("FETCH/HOTELS AXIOS ERROR: ", error)
            if(error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
                return rejectWithValue("The server is taking longer than expected to respond. Please try again in a moment.")
            }

            return rejectWithValue("We could not establish a connection to the server. Please try again in a few minutes.")
        }

        return rejectWithValue("An unexpected error occurred")
    }
    
})



export const fetchSelectedHotelById = createAsyncThunk('hotels/fetchSelectedHotelById', async (hotelId: string, { rejectWithValue }) => {
    const endpoint = `/hotels/find-by-id/${ hotelId }`

    try {
        const response = await publicAxios.get( endpoint)
        return response.data.data[0]
    }
    catch( error ) {
        if(isAxiosError(error)) {
            console.error("FETCH/SELECTED/HOTEL axios error: ", error)
            if(error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
                return rejectWithValue("The server is taking longer than expected to respond. Please try again in a moment.")
            }

            return rejectWithValue("We could not establish a connection to the server. Please try again in a few minutes.")
        }

        return rejectWithValue("An unexpected error occurred")
    }
})



export const searchHotels = createAsyncThunk('hotels/searchHotels', async (query: string, { rejectWithValue }) => {
    const endpoint = '/hotels/find-by-search-query'

    try {
        const response = await publicAxios.get(endpoint, { 
            params: {
                searchTerm: query
            }
        })
        
        return response.data.data
    }
    catch( error ) {
        if(isAxiosError(error)) {
            console.error("FETCH/HOTEL BY QUERY axios error: ", error)
            if(error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
                return rejectWithValue("The server is taking longer than expected to respond. Please try again in a moment.")
            }
            
            return rejectWithValue("We could not establish a connection to the server. Please try again in a few minutes.")
        }

        return rejectWithValue("An unexpected error occurred")
    }
})