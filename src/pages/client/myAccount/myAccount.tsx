import styles from './myAccount.module.scss'
import { Link } from 'react-router'
import { ChevronRight } from 'lucide-react'
import { accountNavItems } from '../../../data/accountNavItems'

const sidebarDisplayName = 'John Doe'
const avatarLetter = 'J'













const MyAccount = () => {
    return (
        <main className={styles.myAccount}>
            <p className={styles.myAccount__breadcrumb}>
                <span>My account</span>
                <ChevronRight size={14} aria-hidden />
                <span>Personal details</span>
            </p>

            <div className={styles.myAccount__shell}>
                <aside className={styles.myAccount__sidebar}>
                    <div className={styles.myAccount__sidebarUser}>
                        <span className={styles.myAccount__avatar} aria-hidden>
                            {avatarLetter}
                        </span>
                        <span className={styles.myAccount__sidebarName}>{sidebarDisplayName}</span>
                    </div>

                    <nav className={styles.myAccount__nav} aria-label="Account sections">
                        {accountNavItems.map((item) => {
                            const Icon = item.icon

                            if (item.kind === 'link') {
                                return (
                                    <Link
                                        key={item.label}
                                        to={item.to}
                                        className={styles.myAccount__navItem}
                                    >
                                        <Icon size={20} aria-hidden />
                                        <span>{item.label}</span>
                                    </Link>
                                )
                            }

                            return (
                                <span
                                    key={item.id}
                                    className={`${styles.myAccount__navItem} ${styles.myAccount__navItemActive}`}
                                    aria-current="page"
                                >
                                    <Icon size={20} aria-hidden />
                                    <span>{item.label}</span>
                                </span>
                            )
                        })}
                    </nav>
                </aside>

                <section className={styles.myAccount__main}>
                    <header className={styles.myAccount__mainHeader}>
                        <div>
                            <h1>Profile</h1>
                            <p>Update your info and find out how it&apos;s used.</p>
                        </div>
                    </header>

                    <div className={styles.myAccount__photoBlock}>
                        <div className={styles.myAccount__avatarLarge}>{avatarLetter}</div>
                        <button type="button" className={styles.myAccount__changePhotoBtn} disabled>
                            Change profile photo
                        </button>
                    </div>

                    <p className={styles.myAccount__privacyNote}>
                        Only your <strong>first name</strong>, <strong>last initial</strong>, and{' '}
                        <strong>current city</strong> may appear alongside your activity to give other
                        travelers helpful context.
                    </p>

                    <form className={styles.myAccount__personalForm} onSubmit={(e) => e.preventDefault()}>
                        <div className={styles.myAccount__fieldGrid}>
                            <div className={styles.myAccount__field}>
                                <label htmlFor="firstName">First name</label>
                                <div className={styles.inputContainer}>
                                    <input
                                        id="firstName"
                                        name="firstName"
                                        type="text"
                                        defaultValue="Alex"
                                    />
                                </div>
                            </div>
                            <div className={styles.myAccount__field}>
                                <label htmlFor="lastName">Last name</label>
                                <div className={styles.inputContainer}>
                                    <input
                                        id="lastName"
                                        name="lastName"
                                        type="text"
                                        defaultValue="Morgan"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className={styles.myAccount__field}>
                            <label htmlFor="city">Current city</label>
                            <div className={styles.inputContainer}>
                                <input
                                    id="city"
                                    name="city"
                                    type="text"
                                    placeholder="Current city"
                                    defaultValue="Accra"
                                />
                            </div>
                        </div>

                        <div className={styles.myAccount__field}>
                            <label htmlFor="country">Country</label>
                            <div className={styles.inputContainer}>
                                <input id="country" name="country" type="text" defaultValue="Ghana" />
                            </div>
                        </div>

                        <div className={styles.myAccount__rows}>
                            <div className={styles.myAccount__row}>
                                <div className={styles.myAccount__rowLabel}>Email address</div>
                                <div className={styles.myAccount__rowValueCol}>
                                    <span>alex.morgan@example.com</span>
                                    <span className={styles.myAccount__verifiedBadge}>Verified</span>
                                    <p className={styles.myAccount__rowHint}>
                                        This is the email you use to sign in. Booking confirmations are sent here.
                                    </p>
                                </div>
                            </div>

                            <div className={styles.myAccount__row}>
                                <div className={styles.myAccount__rowLabel}>Member since</div>
                                <div className={styles.myAccount__rowValue}>January 2024</div>
                            </div>
                        </div>

                        <div className={styles.myAccount__aboutField}>
                            <div className={styles.textareaContainer}>
                                <textarea
                                    id="about"
                                    name="about"
                                    rows={4}
                                    maxLength={160}
                                    aria-label="About you"
                                    placeholder="Tell travelers a little about yourself"
                                    defaultValue=""
                                />
                            </div>
                            <p className={styles.myAccount__charCount}>0/160 max characters</p>
                        </div>

                        <button type="submit" className={styles.myAccount__btnPrimary}>
                            Save personal details
                        </button>
                    </form>
                </section>
            </div>
        </main>
    )
}

export default MyAccount