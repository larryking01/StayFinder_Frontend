import type { BookingTotalWithTax } from "../types/bookingTotal.type"







export const calculateBookingTotal = ( pricePerNight: number, numberOfNights: number, numberOfRooms: number ) => {
  return pricePerNight * numberOfNights * numberOfRooms
}


export const calculateBookingTotalWithTax = ( pricePerNight: number, numberOfNights: number, numberOfRooms: number ) => {
  const totalBeforeTax = calculateBookingTotal( pricePerNight, numberOfNights, numberOfRooms )

  const vat = totalBeforeTax * 0.15
  const nhil = totalBeforeTax * 0.025
  const getFundLevy = totalBeforeTax * 0.025

  const totalTax = vat + nhil + getFundLevy
  const total = totalBeforeTax + totalTax

  const bookingTotal: BookingTotalWithTax = {
    totalBeforeTax,
    vat,
    nhil,
    getFundLevy,
    totalTax,
    total
  }

  return bookingTotal
}