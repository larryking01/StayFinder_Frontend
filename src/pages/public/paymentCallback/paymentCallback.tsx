import styles from './paymentCallback.module.scss'
import { Link } from 'react-router'
import { CircleCheckBig } from 'lucide-react'
import { useEffect } from 'react'
import { useLocation } from 'react-router'









const PaymentCallbackPage = () => {

    const location = useLocation()
    const searchParams = new URLSearchParams(location.search)
    const paymentReference = searchParams.get("trxref") || searchParams.get("reference")


    useEffect(() => {
        console.log("location = ", location)
        console.log("payment reference = ", paymentReference)

    }, [ paymentReference ])


    return (
        <main className={styles.paymentCallback}>
            <article className={styles.paymentCallback__card}>
                <div
                    className={`${styles.paymentCallback__icon} ${styles['paymentCallback__icon--success']}`}
                    aria-hidden
                >
                    <CircleCheckBig size={36} />
                </div>

                <h1 className={styles.paymentCallback__title}>Payment confirmed</h1>

                <p className={styles.paymentCallback__message}>
                    Your payment was successful. Your booking will be updated shortly.
                </p>

                <p className={styles.paymentCallback__message}>
                    Amount paid: <strong>{ paymentReference }</strong>
                </p>

                <p className={styles.paymentCallback__reference}>
                    Reference: <strong>{ paymentReference }</strong>
                </p>

                <div className={styles.paymentCallback__actions}>
                    <Link to="/my-bookings" className={styles.paymentCallback__primaryBtn} replace={true}>
                        View my bookings
                    </Link>
                    <Link to="/" className={styles.paymentCallback__secondaryBtn} replace={true}>
                        Back to home
                    </Link>
                </div>
            </article>
        </main>
    )
}

export default PaymentCallbackPage