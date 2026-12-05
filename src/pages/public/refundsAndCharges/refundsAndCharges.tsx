import './refundsAndCharges.scss'
import { Link } from 'react-router'
import { ArrowLeft, BanknoteArrowDown } from 'lucide-react'
import { useAppSelector } from '../../../hooks/useStore'
import { selectAppName } from '../../../store/features/hotelSlice/hotel.selectors'













const RefundsAndCharges = () => {

    const appName = useAppSelector(selectAppName)


    return (
        <main className="refundsAndCharges">
            <Link to="/support" className="refundsAndCharges__back">
                <ArrowLeft size={20} aria-hidden />
                Back to Help Centre
            </Link>

            <header className="refundsAndCharges__header">
                <div className="refundsAndCharges__headerIcon" aria-hidden>
                    <BanknoteArrowDown size={28} />
                </div>
                <p className="refundsAndCharges__eyebrow">Help article</p>
                <h1>Refunds &amp; Charges</h1>
                <p className="refundsAndCharges__lead">
                    Understand how payments, taxes, and refunds work when you book through {appName}.
                </p>
            </header>

            <article className="refundsAndCharges__content">
                <section>
                    <h2>Overview</h2>
                    <p>
                        When you complete a reservation, you pay the room rate shown at checkout plus applicable taxes and fees.
                        The amount charged depends on the hotel&apos;s rate plan, your stay dates, and the cancellation policy for your room.
                    </p>
                    <p>
                        Refund eligibility is determined by that policy—not by {appName} alone. Always review the cancellation terms on the
                        hotel and checkout pages before you confirm your booking.
                    </p>
                </section>

                <section>
                    <h2>What you may be charged</h2>
                    <ul>
                        <li>
                            <strong>Room rate</strong> — Price per night (or package) for your selected room and dates, multiplied by the
                            number of rooms and nights.
                        </li>
                        <li>
                            <strong>Taxes and levies</strong> — Where shown at checkout, local taxes (such as VAT, NHIL, or GETFund levy)
                            are included in your total. Rates vary by property and destination.
                        </li>
                        <li>
                            <strong>Property fees</strong> — Some hotels charge resort fees, cleaning fees, or deposits. These are disclosed
                            in the property details or fine print when applicable.
                        </li>
                        <li>
                            <strong>Currency</strong> — Prices are displayed in the currency set for the listing. Your card issuer may apply
                            conversion fees for international payments.
                        </li>
                    </ul>
                </section>

                <section>
                    <h2>When refunds apply</h2>
                    <p>You may receive a full or partial refund when:</p>
                    <ul>
                        <li>You cancel within the free-cancellation window shown for your room (e.g. &quot;Fully refundable before [date]&quot;).</li>
                        <li>The hotel or {appName} cancels your stay and you are not offered a suitable alternative.</li>
                        <li>A billing error is confirmed after review by our support team.</li>
                    </ul>
                    <p>
                        <strong>Non-refundable rates</strong> — If you choose a non-refundable or special rate, you may not receive a refund
                        after booking, even if you cancel or do not check in. That restriction is shown before payment.
                    </p>
                </section>

                <section>
                    <h2>How to request a refund</h2>
                    <ol>
                        <li>Sign in and open <Link to="/my-bookings">Bookings &amp; trips</Link> to cancel eligible stays online, or contact the property if instructed.</li>
                        <li>For cancellations outside the self-service flow, use the <Link to="/support">Help Centre</Link> with your booking reference.</li>
                        <li>Keep confirmation emails and any hotel correspondence until the refund is complete.</li>
                    </ol>
                </section>

                <section>
                    <h2>Refund processing times</h2>
                    <p>
                        Approved refunds are returned to your original payment method. Timing depends on your bank or card provider:
                    </p>
                    <ul>
                        <li>We typically initiate refunds within 5–10 business days after approval.</li>
                        <li>It may take an additional 5–14 business days for the amount to appear on your statement.</li>
                    </ul>
                    <p>
                        If you do not see a refund after this period, contact us through Support with your booking ID and payment date.
                    </p>
                </section>

                <section>
                    <h2>Charge disputes</h2>
                    <p>
                        If you do not recognize a charge from {appName}, check whether a pending authorization from a recent booking exists
                        before filing a dispute with your bank. Authorizations often drop off within a few days if the booking was not completed.
                    </p>
                </section>

                <section className="refundsAndCharges__contact">
                    <h2>Still need help?</h2>
                    <p>
                        Visit <Link to="/support">Help Centre</Link> or review your booking details under{' '}
                        <Link to="/my-bookings">My bookings</Link> for cancellation options specific to your stay.
                    </p>
                </section>
            </article>
        </main>
    )
}




export default RefundsAndCharges