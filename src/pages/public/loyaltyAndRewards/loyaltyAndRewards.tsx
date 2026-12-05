import '../../../style/helpArticle.scss'
import { Link } from 'react-router'
import { ArrowLeft, Coins } from 'lucide-react'
import { useAppSelector } from '../../../hooks/useStore'
import { selectAppName } from '../../../store/features/hotelSlice/hotel.selectors'












const LoyaltyAndRewards = () => {

    const appName = useAppSelector(selectAppName)

    return (
        <main className="helpArticle">
            <Link to="/support" className="helpArticle__back">
                <ArrowLeft size={20} aria-hidden />
                Back to Help Centre
            </Link>

            <header className="helpArticle__header">
                <div className="helpArticle__headerIcon" aria-hidden>
                    <Coins size={28} />
                </div>
                <p className="helpArticle__eyebrow">Help article</p>
                <h1>Loyalty &amp; Rewards</h1>
                <p className="helpArticle__lead">
                    Learn how rewards and partner benefits may apply when you book stays with {appName}.
                </p>
            </header>

            <article className="helpArticle__content">
                <section>
                    <h2>Overview</h2>
                    <p>
                        {appName} may offer promotions, member rates, or partner loyalty benefits on selected hotels from time to time.
                        Availability varies by property, dates, and account status. Eligible offers are shown during search and checkout
                        when they apply.
                    </p>
                </section>

                <section>
                    <h2>Earning rewards</h2>
                    <p>When a loyalty programme is active for your account, you might earn benefits by:</p>
                    <ul>
                        <li>Completing eligible stays booked while signed in</li>
                        <li>Booking featured or promotional properties during campaign periods</li>
                        <li>Meeting minimum spend or stay-length requirements stated in the offer terms</li>
                    </ul>
                    <p>
                        Stays cancelled or marked no-show under non-refundable terms typically do not earn rewards. Completed stays
                        usually credit after check-out, subject to the programme rules.
                    </p>
                </section>

                <section>
                    <h2>Redeeming rewards</h2>
                    <p>
                        Redemption options may include discounted nightly rates, booking credits, or upgrades where supported.
                        Enter any promo or member code at checkout when a field is provided, or select an eligible rate flagged as a
                        member offer.
                    </p>
                    <p>
                        Rewards often have expiration dates and cannot be combined with some other discounts unless the terms say otherwise.
                    </p>
                </section>

                <section>
                    <h2>Hotel loyalty programmes</h2>
                    <p>
                        Many hotels run their own loyalty schemes separate from {appName}. Points or status with a hotel chain are
                        governed by that chain&apos;s rules. Unless stated at booking, adding a hotel loyalty number may need to be done
                        at check-in or through the property directly.
                    </p>
                </section>

                <section>
                    <h2>Promotional codes and coupons</h2>
                    <p>
                        Coupons must be valid for your dates, property, and room type. If a code fails at checkout, check spelling,
                        expiry, and whether the rate is already discounted. One code per booking unless the promotion allows stacking.
                    </p>
                </section>

                <section className="helpArticle__contact">
                    <h2>Still need help?</h2>
                    <p>
                        For billing related to promotions, see <Link to="/support/refunds-and-charges">Refunds &amp; Charges</Link>.
                        For general trip questions, visit <Link to="/support/stays">Stays</Link> or the{' '}
                        <Link to="/support">Help Centre</Link>.
                    </p>
                </section>
            </article>
        </main>
    )
}

export default LoyaltyAndRewards