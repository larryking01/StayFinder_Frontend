import '../../../style/helpArticle.scss'
import { Link } from 'react-router'
import { ArrowLeft, ShieldCheck } from 'lucide-react'
import { useAppSelector } from '../../../hooks/useStore'
import { selectAppName } from '../../../store/features/hotelSlice/hotel.selectors'
















const Security = () => {

    const appName = useAppSelector(selectAppName)

    return (
        <main className="helpArticle">
            <Link to="/support" className="helpArticle__back">
                <ArrowLeft size={20} aria-hidden />
                Back to Help Centre
            </Link>

            <header className="helpArticle__header">
                <div className="helpArticle__headerIcon" aria-hidden>
                    <ShieldCheck size={28} />
                </div>
                <p className="helpArticle__eyebrow">Help article</p>
                <h1>Security</h1>
                <p className="helpArticle__lead">
                    How we help protect your {appName} account and how you can stay safe online when booking travel.
                </p>
            </header>

            <article className="helpArticle__content">
                <section>
                    <h2>How we protect your account</h2>
                    <ul>
                        <li>Secure sign-in through our authentication provider with encrypted sessions</li>
                        <li>Protected API connections for booking and account actions</li>
                        <li>Monitoring for unusual sign-in or booking activity where feasible</li>
                    </ul>
                    <p>
                        Payment card details entered at checkout should only be submitted on {appName} pages over HTTPS. We do not
                        display full card numbers in your account area.
                    </p>
                </section>

                <section>
                    <h2>Your responsibilities</h2>
                    <ul>
                        <li>Use a unique, strong password and do not reuse it on other sites</li>
                        <li>Sign out on shared devices and avoid saving passwords on public computers</li>
                        <li>Keep your email account secure—it is used for password resets and booking notices</li>
                        <li>Verify that links in emails point to {appName} before entering credentials</li>
                    </ul>
                </section>

                <section>
                    <h2>Recognising phishing and scams</h2>
                    <p>
                        Fraudsters may send fake booking or payment emails. Warning signs include urgent demands, unfamiliar senders,
                        mismatched links, and requests for passwords or full card details by message.
                    </p>
                    <p>
                        When in doubt, open the site directly by typing the address or using a bookmark, then check{' '}
                        <Link to="/my-bookings">My bookings</Link> instead of clicking email links.
                    </p>
                </section>

                <section>
                    <h2>If you suspect unauthorised access</h2>
                    <ol>
                        <li>Change your password immediately from the sign-in / account flow.</li>
                        <li>Review recent bookings in <Link to="/my-bookings">My bookings</Link> for anything you did not make.</li>
                        <li>Contact us through the <Link to="/support">Help Centre</Link> and your card issuer if a payment looks fraudulent.</li>
                    </ol>
                </section>

                <section>
                    <h2>Reporting vulnerabilities</h2>
                    <p>
                        If you believe you have found a security issue on {appName}, report it responsibly through our support channels.
                        Do not publicly disclose details until we have had a reasonable chance to investigate.
                    </p>
                </section>

                <section className="helpArticle__contact">
                    <h2>Still need help?</h2>
                    <p>
                        See <Link to="/support/account">Account</Link> for profile and password help, and{' '}
                        <Link to="/support/privacy">Privacy</Link> for how we handle personal data.
                    </p>
                </section>
            </article>
        </main>
    )
}

export default Security