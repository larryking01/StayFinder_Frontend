import '../../../style/helpArticle.scss'
import { Link } from 'react-router'
import { ArrowLeft, TriangleAlert } from 'lucide-react'
import { useAppSelector } from '../../../hooks/useStore'
import { selectAppName } from '../../../store/features/hotelSlice/hotel.selectors'













const TravelAlerts = () => {

    const appName = useAppSelector(selectAppName)

    return (
        <main className="helpArticle">
            <Link to="/support" className="helpArticle__back">
                <ArrowLeft size={20} aria-hidden />
                Back to Help Centre
            </Link>

            <header className="helpArticle__header">
                <div className="helpArticle__headerIcon" aria-hidden>
                    <TriangleAlert size={28} />
                </div>
                <p className="helpArticle__eyebrow">Help article</p>
                <h1>Travel Alerts</h1>
                <p className="helpArticle__lead">
                    Stay informed about events that may affect your travel plans and hotel stays booked through {appName}.
                </p>
            </header>

            <article className="helpArticle__content">
                <section>
                    <h2>What are travel alerts?</h2>
                    <p>
                        Travel alerts are notices about situations that could disrupt or change your trip—severe weather, public
                        health guidance, local unrest, transport strikes, or property-specific closures. They help you decide whether
                        to travel, rebook, or contact your hotel.
                    </p>
                </section>

                <section>
                    <h2>Where we share information</h2>
                    <ul>
                        <li>On the <Link to="/support">Help Centre</Link> when we have platform-wide guidance</li>
                        <li>In booking confirmation emails for affected regions or dates, when applicable</li>
                        <li>On individual hotel pages when a property reports a closure or restriction</li>
                    </ul>
                    <p>
                        Official government and health authority websites remain the primary source for entry requirements,
                        visas, and safety advisories. Always check those before international travel.
                    </p>
                </section>

                <section>
                    <h2>If your destination is affected</h2>
                    <ol>
                        <li>Review your booking in <Link to="/my-bookings">My bookings</Link> and the property&apos;s cancellation policy.</li>
                        <li>Contact the hotel for on-the-ground updates (access, check-in hours, local conditions).</li>
                        <li>If the hotel cancels or cannot honour your stay, see <Link to="/support/refunds-and-charges">Refunds &amp; Charges</Link> for refund options.</li>
                        <li>Consider changing dates instead of cancelling if policies allow rebooking.</li>
                    </ol>
                </section>

                <section>
                    <h2>Force majeure and extraordinary events</h2>
                    <p>
                        During widespread disruptions, hotels and {appName} may offer flexible rebooking or credits according to
                        each property&apos;s rules and local law. Timelines and remedies vary; documentation of the event may be required
                        for reimbursement claims.
                    </p>
                </section>

                <section>
                    <h2>Stay prepared</h2>
                    <ul>
                        <li>Keep contact details and confirmation numbers accessible offline.</li>
                        <li>Allow extra time for border, health, or transport checks.</li>
                        <li>Subscribe to alerts from your government&apos;s travel advisory service for your destination.</li>
                    </ul>
                </section>

                <section className="helpArticle__contact">
                    <h2>Still need help?</h2>
                    <p>
                        For trip-specific support, use the <Link to="/support">Help Centre</Link> with your booking reference.
                        For stay details, see <Link to="/support/stays">Stays</Link>.
                    </p>
                </section>
            </article>
        </main>
    )
}

export default TravelAlerts