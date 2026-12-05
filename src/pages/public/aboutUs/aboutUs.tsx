import styles from './aboutUs.module.scss'
import { Link } from 'react-router'
import { useAppSelector } from '../../../hooks/useStore'
import { selectAppName } from '../../../store/features/hotelSlice/hotel.selectors'
import { whoAreWeImages } from '../../../data/whoAreWe'
import { partnerIcons } from '../../../data/partnerIcons'
import { ourValuesData } from '../../../data/ourValuesData'















const AboutUs = () => {

    const appName = useAppSelector(selectAppName)

    return (
        <main className={styles.aboutUs}>
            <section className={styles.aboutUs__hero}>
                <p className={styles.aboutUs__heroEyebrow}>About {appName}</p>
                <h1>Find. Stay. Enjoy.</h1>
                <p className={styles.aboutUs__heroLead}>
                    We make it simple to discover great hotels, compare options, and book stays you can feel good about.
                </p>
            </section>

            <article className={styles.aboutUs__content}>
                <section className={styles.aboutUs__section}>
                    <h2 className={styles.aboutUs__title}>Who we are</h2>
                    <p className={styles.aboutUs__body}>
                        {appName} is a modern hotel booking platform for travelers who want clarity, choice, and a smooth
                        path from inspiration to check-in. Whether you are planning a weekend in Accra, a business visit,
                        or a family holiday, we connect you with hotels, resorts, lodges, and apartments across a range of
                        destinations.
                    </p>
                    <p className={styles.aboutUs__body}>
                        Our team combines hospitality know-how with thoughtful product design—so search, filters, reviews,
                        and checkout feel fast on every device. We partner with established properties and continue to grow
                        our network with quality and guest experience in mind.
                    </p>
                </section>

                <section className={styles.aboutUs__section}>
                    <h2 className={styles.aboutUs__title}>Our mission</h2>
                    <p className={styles.aboutUs__body}>
                        To give every traveler access to exceptional places to stay—without hidden friction. That means
                        reliable information, fair presentation of rates and policies, and tools to manage bookings in one
                        place once you sign in.
                    </p>
                </section>

                <section className={styles.aboutUs__section}>
                    <h2 className={styles.aboutUs__title}>What we believe</h2>
                    <div className={styles.aboutUs__valuesGrid}>
                        {
                            ourValuesData.map(({ title, description, icon: Icon }) => (
                                <article key={title} className={styles.aboutUs__valueCard}>
                                    <Icon size={26} className={styles.aboutUs__valueIcon} aria-hidden />
                                    <h3>{title}</h3>
                                    <p>{description}</p>
                                </article>
                            ))
                        }
                    </div>
                </section>

                <section className={styles.aboutUs__section}>
                    <h2 className={styles.aboutUs__title}>A glimpse of where you could stay</h2>
                    <p className={styles.aboutUs__body}>
                        From city hotels to scenic getaways—these are a few of the kinds of experiences our community books.
                    </p>
                    <div className={styles.aboutUs__gallery}>
                        {
                            whoAreWeImages.map((image, index) => (
                                <img
                                    key={image}
                                    src={image}
                                    alt={`Travel destination showcase ${index + 1}`}
                                    className={styles.aboutUs__galleryImage}
                                />
                            ))
                        }
                    </div>
                </section>

                <section className={styles.aboutUs__section}>
                    <h2 className={styles.aboutUs__title}>Partnering for better travel</h2>
                    <p className={styles.aboutUs__body}>
                        We collaborate with leading hospitality brands and distribution partners so you see competitive
                        offers and trusted inventory. Together we are making travel planning simpler, smarter, and more
                        accessible across the region.
                    </p>
                    <div className={styles.aboutUs__partners}>
                        {
                            partnerIcons.map((icon) => (
                                <img src={icon.src} key={icon.name} alt={icon.name} />
                            ))
                        }
                    </div>
                </section>

                <section className={styles.aboutUs__cta}>
                    <h2 className={styles.aboutUs__title}>Ready to explore?</h2>
                    <p className={styles.aboutUs__body}>
                        Start your next trip on the home page, get answers in the Help Centre, or list your property with us.
                    </p>
                    <div className={styles.aboutUs__ctaActions}>
                        <Link to="/" className={styles.aboutUs__btnPrimary}>
                            Search hotels
                        </Link>
                        <Link to="/support" className={styles.aboutUs__btnSecondary}>
                            Visit Help Centre
                        </Link>
                        <Link to="/list-your-hotel" className={styles.aboutUs__btnSecondary}>
                            List your hotel
                        </Link>
                    </div>
                    <p className={styles.aboutUs__contact}>
                        Questions? Reach us at support@{appName.toLowerCase()}.com · +233 552 531 004 · Accra, Ghana
                    </p>
                </section>
            </article>
        </main>
    )
}

export default AboutUs