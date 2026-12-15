export interface BookingTotalWithTax {
  totalBeforeTax: number
  vat: number
  nhil: number
  getFundLevy: number
  totalTax: number
  total: number
}