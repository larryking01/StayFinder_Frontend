import styles from './paymentCallback.module.scss'
import { Link } from 'react-router'
import { CircleCheckBig, Loader } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { useAppDispatch } from '../../../hooks/useStore'
import { verifyBookingPayment } from '../../../store/features/bookingSlice/booking.thunks'
import type { VerifyTransactionResponse } from '../../../types/paystack.type'
import { showToast } from '../../../store/features/toastSlice/toast.slice'
import { confirmUserBooking } from '../../../store/features/bookingSlice/booking.thunks'








const PaymentCallbackPage = () => {

    const [ amountPaid, setAmountPaid ] = useState(0)
    const [ transactionVerified, setTransactionVerified ] = useState( false )
    const dispatch = useAppDispatch()
    const location = useLocation()
    const searchParams = new URLSearchParams(location.search)
    const paymentReference = searchParams.get("trxref") || searchParams.get("reference")


    useEffect(() => {
        verifyPaymentReference(paymentReference)
    
    }, [ paymentReference, dispatch ])


    async function verifyPaymentReference(reference: string | null) {
        try {
            if(!reference) {
                return
            }

            const result = await dispatch(verifyBookingPayment(reference)).unwrap() as VerifyTransactionResponse
            // divide by 100 to get the cedi equivalent as paystack returns amounts in the smallest currency units
            const normalizedAmount = (result.data.amount) / 100
            setAmountPaid(normalizedAmount)
            setTransactionVerified(true)
            await dispatch(confirmUserBooking(reference))
            // setBookingConfirmed( true )
            // dispatch(showToast({
            //     type: 'success',
            //     title: 'Booking Confirmed!',
            //     description: 'Your payment has been verified successfully. Your booking is now confirmed. 🎉'
            // }))
        }
        catch(error) {
            console.error(error)
            dispatch(showToast({
                type: 'error',
                title: 'Payment verification failed',
                description: "We couldn't confirm your payment. Please try again or contact support if you believe you've been charged."
            }))
        }
    }


    return (
        <main className={styles.paymentCallback}>
            <article className={styles.paymentCallback__card}>
                <div
                    className={`${styles.paymentCallback__icon} ${styles['paymentCallback__icon--success']}`}
                    aria-hidden
                >
                    { transactionVerified ? <CircleCheckBig size={36} /> : <Loader size={ 36 } />}
                </div>

                <h1 className={styles.paymentCallback__title}>
                    { transactionVerified ? 'Payment Confirmed' : 'Verifying your payment...' }
                </h1>

                <p className={styles.paymentCallback__message}>
                    {
                        transactionVerified ? 
                            'Your payment was successful. Your booking will be confirmed shortly.'
                            :
                            'Please wait while we confirm your transaction. This should only take a moment.'
                    }
                </p>

                {
                    transactionVerified &&  
                        <p className={styles.paymentCallback__message}>
                            Amount paid: <strong>GHS { amountPaid }</strong>
                        </p>
                }

                {
                    transactionVerified && 
                        <p className={styles.paymentCallback__reference}>
                            Reference: <strong>{ paymentReference }</strong>
                        </p>
                }

                {
                    transactionVerified && 
                        <div className={styles.paymentCallback__actions}>
                            <Link to="/my-bookings" className={styles.paymentCallback__primaryBtn} replace={true}>
                                View my bookings
                            </Link>
                            <Link to="/" className={styles.paymentCallback__secondaryBtn} replace={true}>
                                Back to home
                            </Link>
                        </div>
                }
            </article>
        </main>
    )
}

export default PaymentCallbackPage