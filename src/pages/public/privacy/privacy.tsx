import '../../../style/helpArticle.scss'
import { Link } from 'react-router'
import { ArrowLeft, ShieldBan } from 'lucide-react'
import { useAppSelector } from '../../../hooks/useStore'
import { selectAppName } from '../../../store/features/hotelSlice/hotel.selectors'













const Privacy = () => {

    const appName = useAppSelector(selectAppName)

    return (
        <main className="helpArticle">
            <Link to="/support" className="helpArticle__back">
                <ArrowLeft size={20} aria-hidden />
                Back to Help Centre
            </Link>

            <header className="helpArticle__header">
                <div className="helpArticle__headerIcon" aria-hidden>
                    <ShieldBan size={28} />
                </div>
                <p className="helpArticle__eyebrow">Help article</p>
                <h1>Privacy</h1>
                <p className="helpArticle__lead">
                    How {appName} collects, uses, and protects your personal information when you use our service.
                </p>
            </header>

            <article className="helpArticle__content">
                <section>
                    <h2>Overview</h2>
                    <p>
                        We process personal data to provide hotel search and booking services, communicate about your trips,
                        improve our platform, and meet legal obligations. This summary explains common practices; a full privacy
                        policy may be published separately on the site.
                    </p>
                </section>

                <section>
                    <h2>Information we collect</h2>
                    <ul>
                        <li>
                            <strong>Account data</strong> — Email, name, and authentication details when you register or sign in.
                        </li>
                        <li>
                            <strong>Booking data</strong> — Guest names, contact details, stay dates, preferences, and payment-related
                            metadata needed to complete reservations.
                        </li>
                        <li>
                            <strong>Usage data</strong> — How you interact with the site (e.g. pages viewed, search terms) to improve
                            performance and relevance.
                        </li>
                        <li>
                            <strong>Device and log data</strong> — Browser type, IP address, and timestamps for security and diagnostics.
                        </li>
                    </ul>
                </section>

                <section>
                    <h2>How we use your information</h2>
                    <ul>
                        <li>Process and manage your hotel bookings</li>
                        <li>Send confirmations, updates, and support responses</li>
                        <li>Authenticate you and protect against fraud or abuse</li>
                        <li>Comply with applicable laws and respond to lawful requests</li>
                    </ul>
                    <p>
                        We do not sell your personal information to third parties for their marketing. Hotels and payment partners
                        receive only what they need to fulfil your stay.
                    </p>
                </section>

                <section>
                    <h2>Cookies and local storage</h2>
                    <p>
                        We use cookies and similar technologies to keep you signed in and remember search preferences (such as
                        destination and dates stored locally in your browser). You can limit cookies in your browser settings, though
                        some features may not work correctly without them.
                    </p>
                </section>

                <section>
                    <h2>Your choices and rights</h2>
                    <p>Depending on where you live, you may have the right to:</p>
                    <ul>
                        <li>Access or receive a copy of personal data we hold about you</li>
                        <li>Correct inaccurate information</li>
                        <li>Request deletion, subject to legal and booking record requirements</li>
                        <li>Object to or restrict certain processing</li>
                    </ul>
                    <p>
                        To exercise these rights, contact us through the <Link to="/support">Help Centre</Link> with enough detail to
                        verify your identity.
                    </p>
                </section>

                <section>
                    <h2>Data retention</h2>
                    <p>
                        We keep account and booking records for as long as needed to provide services, resolve disputes, and meet tax
                        and regulatory requirements, then delete or anonymise data where appropriate.
                    </p>
                </section>

                <section className="helpArticle__contact">
                    <h2>Still need help?</h2>
                    <p>
                        For privacy questions, reach out via <Link to="/support">Help Centre</Link>. For account access, see{' '}
                        <Link to="/support/account">Account</Link> and <Link to="/support/security">Security</Link>.
                    </p>
                </section>
            </article>
        </main>
    )
}

export default Privacy