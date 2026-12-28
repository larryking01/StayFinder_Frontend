export interface Booking {
    id?: string

    userId: string
    userEmail: string

    hotelId: string
    hotelName: string
    hotelCoverImage: string

    roomId: string
    roomType: string

    startDate: Date
    endDate: Date
    numberOfNights: number

    numberOfAdults: number
    numberOfChildren: number
    numberOfRooms: number

    pricePerNight: number
    totalPrice: number
    currency: string

    status: BookingStatus
    paymentStatus: PaymentStatus
    paymentReference: string

    createdAt?: Date
    updatedAt?: Date
}


type BookingStatus = | "pending" | "confirmed" | "cancelled" | "completed";

type PaymentStatus = | "pending" | "paid" | "refunded";


export interface BookingFormData {
    firstName: string,
    lastName: string,
    email: string,
    countryCode: string,
    phoneNumber: string,
    specialRequests?: string,
    couponCode?: string
}


export interface PaystackInitializationPayload {
    amount: number,
    currency: string,
    email: string,
    paymentReference: string
}
