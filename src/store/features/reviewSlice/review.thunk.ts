import { createAsyncThunk } from "@reduxjs/toolkit";
import { publicAxios } from "../../../api/axios.public.instance";
import { isAxiosError } from "axios";








export const fetchHotelReviewsById = createAsyncThunk('reviews/fetchHotelReviewsById', async (hotelId: string, { rejectWithValue }) => {
    
    const endpoint = `/reviews/find-by-hotel/${ hotelId }`

    try {
        const response = await publicAxios.get( endpoint )
        console.error("hotel reviews = ", response.data.data)
        return response.data.data
    }
    catch( error ) {
        if(isAxiosError(error)) {
            console.error("axios error fetching hotel reviews: ", error)
            if(error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
                return rejectWithValue("The server is taking longer than expected to respond. Please try again in a moment.")
            }
            
            return rejectWithValue("We could not establish a connection to the server. Please try again in a few minutes.")
        }

        return rejectWithValue("An unexpected error occurred")
    }
})