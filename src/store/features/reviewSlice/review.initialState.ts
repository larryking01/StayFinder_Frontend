import type { Review } from "../../../types/review.type";





export interface ReviewState {
    loadingReviews: boolean,
    error: string | null,
    hotelReviews: Review[]
}



export const reviewInitialState: ReviewState = {
    loadingReviews: false,
    error: null,
    hotelReviews: []
}