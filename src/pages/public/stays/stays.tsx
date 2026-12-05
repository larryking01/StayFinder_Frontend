import '../../../style/helpArticle.scss'
import { Link } from 'react-router'
import { ArrowLeft, BedDouble } from 'lucide-react'
import { useAppSelector } from '../../../hooks/useStore'
import { selectAppName } from '../../../store/features/hotelSlice/hotel.selectors'











const Stays = () => {

    const appName = useAppSelector(selectAppName)


    return (
        <main className="helpArticle">
            <Link to="/support" className="helpArticle__back">
                <ArrowLeft size={20} aria-hidden />
                Back to Help Centre
            </Link>

            <header className="helpArticle__header">
                <div className="helpArticle__headerIcon" aria-hidden>
                    <BedDouble size={28} />
                </div>
                <p className="helpArticle__eyebrow">Help article</p>
                <h1>Stays</h1>
                <p className="helpArticle__lead">
                    How to search, book, and make the most of your hotel stay with {appName}.
                </p>
            </header>

            <article className="helpArticle__content">
                <section>
                    <h2>Finding a place to stay</h2>
                    <p>
                        Start on the home page or open search results. Use the reservation bar to enter a destination,
                        your check-in and check-out dates, and how many guests and rooms you need. Your choices are saved
                        in your browser so you can pick up where you left off.
                    </p>
                    <p>
                        Search results show hotels that match your destination. You can compare prices, ratings, and locations
                        before opening a property page for full details.
                    </p>
                </section>

                <section>
                    <h2>Hotel and room details</h2>
                    <p>Each property page includes:</p>
                    <ul>
                        <li>Photos, description, and location</li>
                        <li>Amenities, policies, and house rules</li>
                        <li>Available room types with rates for your dates</li>
                        <li>Guest reviews and average ratings</li>
                        <li>Accepted payment methods and check-in times</li>
                    </ul>
                    <p>
                        Select a room to continue to checkout. Rates and availability are tied to the dates and guest count
                        in your reservation bar—update them on the property page if your plans change.
                    </p>
                </section>

                <section>
                    <h2>Booking your stay</h2>
                    <ol>
                        <li>Confirm dates, guests, and rooms on the checkout page.</li>
                        <li>Enter guest contact details and complete payment as prompted.</li>
                        <li>Review the cancellation policy and property fine print before you pay.</li>
                        <li>After confirmation, your stay appears under <Link to="/my-bookings">Bookings &amp; trips</Link> when you are signed in.</li>
                    </ol>
                </section>

                <section>
                    <h2>Check-in and check-out</h2>
                    <p>
                        Standard check-in and check-out times are listed on each hotel page. Some properties offer early check-in
                        or late check-out for a fee, or subject to availability—contact the hotel directly or add a note in special
                        requests at checkout when that option is available.
                    </p>
                    <p>
                        Bring a valid ID and the payment card used to book if the property requires it. Third-party bookings may
                        need your {appName} confirmation reference at the front desk.
                    </p>
                </section>

                <section>
                    <h2>Changes and cancellations</h2>
                    <p>
                        Whether you can change dates or cancel for free depends on the room rate you selected. Flexible rates show a
                        refundable deadline; non-refundable rates may not allow cancellation after booking.
                    </p>
                    <p>
                        Manage eligible bookings from <Link to="/my-bookings">My bookings</Link>. For refund timing and fees, see our{' '}
                        <Link to="/support/refunds-and-charges">Refunds &amp; Charges</Link> article.
                    </p>
                </section>

                <section>
                    <h2>During your stay</h2>
                    <ul>
                        <li>Follow the property&apos;s house rules and quiet hours.</li>
                        <li>Report maintenance or service issues to hotel staff first—they can resolve them fastest.</li>
                        <li>For booking or payment problems on {appName}&apos;s side, contact us through the <Link to="/support">Help Centre</Link>.</li>
                    </ul>
                </section>

                <section className="helpArticle__contact">
                    <h2>Still need help?</h2>
                    <p>
                        Browse more topics in the <Link to="/support">Help Centre</Link> or sign in to view upcoming stays in{' '}
                        <Link to="/my-bookings">My bookings</Link>.
                    </p>
                </section>
            </article>
        </main>
    )
}




export default Stays