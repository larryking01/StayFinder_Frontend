import '../../../style/helpArticle.scss'
import { Link } from 'react-router'
import { ArrowLeft, CircleUser } from 'lucide-react'
import { useAppSelector } from '../../../hooks/useStore'
import { selectAppName } from '../../../store/features/hotelSlice/hotel.selectors'

const Account = () => {

    const appName = useAppSelector(selectAppName)

    return (
        <main className="helpArticle">
            <Link to="/support" className="helpArticle__back">
                <ArrowLeft size={20} aria-hidden />
                Back to Help Centre
            </Link>

            <header className="helpArticle__header">
                <div className="helpArticle__headerIcon" aria-hidden>
                    <CircleUser size={28} />
                </div>
                <p className="helpArticle__eyebrow">Help article</p>
                <h1>Account</h1>
                <p className="helpArticle__lead">
                    Create and manage your {appName} account, profile, and sign-in settings.
                </p>
            </header>

            <article className="helpArticle__content">
                <section>
                    <h2>Creating an account</h2>
                    <p>
                        Register with a valid email address and password from the <Link to="/accounts/register">sign-up page</Link>.
                        We use your email to send booking confirmations and important trip updates.
                    </p>
                    <p>
                        You can browse hotels without an account, but you need to be signed in to complete bookings and view
                        them in <Link to="/my-bookings">My bookings</Link>.
                    </p>
                </section>

                <section>
                    <h2>Signing in and signing out</h2>
                    <p>
                        Use <Link to="/accounts">Sign in</Link> with the email and password you registered with. Your session stays
                        active on trusted devices until you sign out or clear site data.
                    </p>
                    <p>
                        Sign out from the account menu in the navigation bar. Always sign out on shared or public computers.
                    </p>
                </section>

                <section>
                    <h2>Profile information</h2>
                    <p>Your profile stores details such as:</p>
                    <ul>
                        <li>First and last name</li>
                        <li>Email address used for login and confirmations</li>
                    </ul>
                    <p>
                        Update your profile through your account settings when that feature is available in the app, or contact
                        support if you need to change the email tied to active bookings.
                    </p>
                </section>

                <section>
                    <h2>Password and access</h2>
                    <p>
                        If you forget your password, use the reset flow on the sign-in page. You will receive an email with
                        instructions to choose a new password.
                    </p>
                    <p>
                        Choose a strong, unique password and do not share it. {appName} will never ask for your password by email
                        or phone. See our <Link to="/support/security">Security</Link> article for more tips.
                    </p>
                </section>

                <section>
                    <h2>Deleting or closing your account</h2>
                    <p>
                        To close your account, resolve or cancel any upcoming bookings first. Then contact us through the{' '}
                        <Link to="/support">Help Centre</Link> so we can confirm your request and handle data in line with our{' '}
                        <Link to="/support/privacy">Privacy</Link> policy.
                    </p>
                </section>

                <section className="helpArticle__contact">
                    <h2>Still need help?</h2>
                    <p>
                        Return to the <Link to="/support">Help Centre</Link> or sign in to manage trips under{' '}
                        <Link to="/my-bookings">My bookings</Link>.
                    </p>
                </section>
            </article>
        </main>
    )
}

export default Account