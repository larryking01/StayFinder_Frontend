import { createAsyncThunk } from "@reduxjs/toolkit"
import { getStoredStartDate, getStoredEndDate } from "../../../utils/persistReservationDetails"
import { setIntendedStartDate, setIntendedEndDate } from "./reservation.slice"








export const initializeTripDates = createAsyncThunk("reservation/initializeTripDates", async (_, { dispatch }) => {

    const storedStartDate = getStoredStartDate()
    const storedEndDate = getStoredEndDate()

    if (!storedStartDate || !storedEndDate) {
        return
    }

    dispatch(setIntendedStartDate(storedStartDate))
    dispatch(setIntendedEndDate(storedEndDate))
}
)