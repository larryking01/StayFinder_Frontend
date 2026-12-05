import styles from './listHotel.module.scss'
import { useState, type FormEvent } from 'react'
import { useAppSelector } from '../../../hooks/useStore'
import { selectAppName } from '../../../store/features/hotelSlice/hotel.selectors'
import type { CreateHotelPayload } from '../../../types/hotel.model'
import { paymentOptions } from '../../../data/paymentOptions'






const defaultHotelForm: CreateHotelPayload = {
    hotelName: '',
    shortDescription: '',
    fullDescription: '',
    streetAddress: '',
    city: '',
    country: 'Ghana',
    latitude: 0,
    longitude: 0,
    startingPrice: 0,
    currency: 'GHS',
    priceRange: '$$',
    isAvailable: true,
    numberOfRoomsAvailable: 1,
    coverImageURL: '',
    galleryImages: [],
    averageRating: 0,
    reviewCount: 0,
    starRating: 3,
    minimumStay: 1,
    maximumStay: 30,
    amenities: [],
    policies: [],
    accessibilityFeatures: [],
    checkInTime: '14:00',
    checkOutTime: '11:00',
    houseRules: [],
    contactPhone: '',
    contactEmail: '',
    acceptedPaymentMethods: [],
    finePrint: '',
    isFeatured: false,
}










const ListHotel = () => {

    const appName = useAppSelector(selectAppName)
    const [form, setForm] = useState<CreateHotelPayload>(defaultHotelForm)
    const [amenitiesText, setAmenitiesText] = useState('')
    const [policiesText, setPoliciesText] = useState('')
    const [accessibilityText, setAccessibilityText] = useState('')
    const [houseRulesText, setHouseRulesText] = useState('')
    const [galleryText, setGalleryText] = useState('')

    const updateField = <K extends keyof CreateHotelPayload>(
        key: K,
        value: CreateHotelPayload[K],
    ) => {
        setForm((prev) => ({ ...prev, [key]: value }))
    }

    const togglePaymentMethod = (method: string) => {
        setForm((prev) => {
            const hasMethod = prev.acceptedPaymentMethods.includes(method)
            return {
                ...prev,
                acceptedPaymentMethods: hasMethod
                    ? prev.acceptedPaymentMethods.filter((m) => m !== method)
                    : [...prev.acceptedPaymentMethods, method],
            }
        })
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
    }

    return (
        <main className={styles.listHotel}>
            <header className={styles.listHotel__header}>
                <h1>List your property</h1>
                <p>
                    Add your hotel to {appName}. Complete the form below with your property details.
                    All fields match the listing data we store on the platform.
                </p>
            </header>

            <form className={styles.listHotel__form} onSubmit={handleSubmit} noValidate>
                <section className={styles.listHotel__section}>
                    <h2>Basic information</h2>
                    <div className={styles.listHotel__field}>
                        <label htmlFor="hotelName">Hotel name <span className={styles.listHotel__required}>*</span></label>
                        <input
                            id="hotelName"
                            name="hotelName"
                            type="text"
                            required
                            value={form.hotelName}
                            onChange={(e) => updateField('hotelName', e.target.value)}
                            placeholder="e.g. Accra Skyline Hotel"
                        />
                    </div>
                    <div className={styles.listHotel__field}>
                        <label htmlFor="shortDescription">Short description <span className={styles.listHotel__required}>*</span></label>
                        <input
                            id="shortDescription"
                            name="shortDescription"
                            type="text"
                            required
                            maxLength={160}
                            value={form.shortDescription}
                            onChange={(e) => updateField('shortDescription', e.target.value)}
                            placeholder="Brief summary for cards and search results"
                        />
                    </div>
                    <div className={styles.listHotel__field}>
                        <label htmlFor="fullDescription">Full description <span className={styles.listHotel__required}>*</span></label>
                        <textarea
                            id="fullDescription"
                            name="fullDescription"
                            required
                            rows={6}
                            value={form.fullDescription}
                            onChange={(e) => updateField('fullDescription', e.target.value)}
                            placeholder="Detailed overview of your property, atmosphere, and highlights"
                        />
                    </div>
                    <div className={styles.listHotel__row}>
                        <div className={styles.listHotel__field}>
                            <label htmlFor="starRating">Star rating <span className={styles.listHotel__required}>*</span></label>
                            <select
                                id="starRating"
                                name="starRating"
                                required
                                value={form.starRating}
                                onChange={(e) => updateField('starRating', Number(e.target.value))}
                            >
                                {[1, 2, 3, 4, 5].map((n) => (
                                    <option key={n} value={n}>{n} star{n > 1 ? 's' : ''}</option>
                                ))}
                            </select>
                        </div>
                        <div className={styles.listHotel__field}>
                            <span className={styles.listHotel__label}>Guest reviews</span>
                            <p className={styles.listHotel__hint}>
                                Average rating and review count start at 0 and are updated automatically after guests leave reviews.
                            </p>
                        </div>
                    </div>
                </section>

                <section className={styles.listHotel__section}>
                    <h2>Location</h2>
                    <div className={styles.listHotel__field}>
                        <label htmlFor="streetAddress">Street address <span className={styles.listHotel__required}>*</span></label>
                        <input
                            id="streetAddress"
                            name="streetAddress"
                            type="text"
                            required
                            value={form.streetAddress}
                            onChange={(e) => updateField('streetAddress', e.target.value)}
                        />
                    </div>
                    <div className={styles.listHotel__row}>
                        <div className={styles.listHotel__field}>
                            <label htmlFor="city">City <span className={styles.listHotel__required}>*</span></label>
                            <input
                                id="city"
                                name="city"
                                type="text"
                                required
                                value={form.city}
                                onChange={(e) => updateField('city', e.target.value)}
                            />
                        </div>
                        <div className={styles.listHotel__field}>
                            <label htmlFor="country">Country <span className={styles.listHotel__required}>*</span></label>
                            <input
                                id="country"
                                name="country"
                                type="text"
                                required
                                value={form.country}
                                onChange={(e) => updateField('country', e.target.value)}
                            />
                        </div>
                    </div>
                    <div className={styles.listHotel__row}>
                        <div className={styles.listHotel__field}>
                            <label htmlFor="latitude">Latitude <span className={styles.listHotel__required}>*</span></label>
                            <input
                                id="latitude"
                                name="latitude"
                                type="number"
                                required
                                step="any"
                                value={form.latitude || ''}
                                onChange={(e) => updateField('latitude', Number(e.target.value))}
                                placeholder="5.6037"
                            />
                        </div>
                        <div className={styles.listHotel__field}>
                            <label htmlFor="longitude">Longitude <span className={styles.listHotel__required}>*</span></label>
                            <input
                                id="longitude"
                                name="longitude"
                                type="number"
                                required
                                step="any"
                                value={form.longitude || ''}
                                onChange={(e) => updateField('longitude', Number(e.target.value))}
                                placeholder="-0.1870"
                            />
                        </div>
                    </div>
                </section>

                <section className={styles.listHotel__section}>
                    <h2>Pricing &amp; availability</h2>
                    <div className={styles.listHotel__row}>
                        <div className={styles.listHotel__field}>
                            <label htmlFor="startingPrice">Starting price (per night) <span className={styles.listHotel__required}>*</span></label>
                            <input
                                id="startingPrice"
                                name="startingPrice"
                                type="number"
                                required
                                min={0}
                                step="0.01"
                                value={form.startingPrice || ''}
                                onChange={(e) => updateField('startingPrice', Number(e.target.value))}
                            />
                        </div>
                        <div className={styles.listHotel__field}>
                            <label htmlFor="currency">Currency <span className={styles.listHotel__required}>*</span></label>
                            <select
                                id="currency"
                                name="currency"
                                required
                                value={form.currency}
                                onChange={(e) => updateField('currency', e.target.value)}
                            >
                                <option value="GHS">GHS</option>
                                <option value="USD">USD</option>
                                <option value="EUR">EUR</option>
                                <option value="GBP">GBP</option>
                            </select>
                        </div>
                        <div className={styles.listHotel__field}>
                            <label htmlFor="priceRange">Price range <span className={styles.listHotel__required}>*</span></label>
                            <select
                                id="priceRange"
                                name="priceRange"
                                required
                                value={form.priceRange}
                                onChange={(e) => updateField('priceRange', e.target.value)}
                            >
                                <option value="$">$ — Budget</option>
                                <option value="$$">$$ — Mid-range</option>
                                <option value="$$$">$$$ — Premium</option>
                                <option value="$$$$">$$$$ — Luxury</option>
                            </select>
                        </div>
                    </div>
                    <div className={styles.listHotel__row}>
                        <div className={styles.listHotel__field}>
                            <label htmlFor="numberOfRoomsAvailable">Rooms available <span className={styles.listHotel__required}>*</span></label>
                            <input
                                id="numberOfRoomsAvailable"
                                name="numberOfRoomsAvailable"
                                type="number"
                                required
                                min={1}
                                value={form.numberOfRoomsAvailable}
                                onChange={(e) => updateField('numberOfRoomsAvailable', Number(e.target.value))}
                            />
                        </div>
                        <div className={styles.listHotel__field}>
                            <label htmlFor="minimumStay">Minimum stay (nights) <span className={styles.listHotel__required}>*</span></label>
                            <input
                                id="minimumStay"
                                name="minimumStay"
                                type="number"
                                required
                                min={1}
                                value={form.minimumStay}
                                onChange={(e) => updateField('minimumStay', Number(e.target.value))}
                            />
                        </div>
                        <div className={styles.listHotel__field}>
                            <label htmlFor="maximumStay">Maximum stay (nights) <span className={styles.listHotel__required}>*</span></label>
                            <input
                                id="maximumStay"
                                name="maximumStay"
                                type="number"
                                required
                                min={1}
                                value={form.maximumStay}
                                onChange={(e) => updateField('maximumStay', Number(e.target.value))}
                            />
                        </div>
                    </div>
                    <div className={styles.listHotel__checks}>
                        <label className={styles.listHotel__checkLabel}>
                            <input
                                type="checkbox"
                                checked={form.isAvailable}
                                onChange={(e) => updateField('isAvailable', e.target.checked)}
                            />
                            Property is available for booking
                        </label>
                        <label className={styles.listHotel__checkLabel}>
                            <input
                                type="checkbox"
                                checked={form.isFeatured}
                                onChange={(e) => updateField('isFeatured', e.target.checked)}
                            />
                            Feature this property on the home page (subject to review)
                        </label>
                    </div>
                </section>

                <section className={styles.listHotel__section}>
                    <h2>Images</h2>
                    <div className={styles.listHotel__field}>
                        <label htmlFor="coverImageURL">Cover image URL <span className={styles.listHotel__required}>*</span></label>
                        <input
                            id="coverImageURL"
                            name="coverImageURL"
                            type="url"
                            required
                            value={form.coverImageURL}
                            onChange={(e) => updateField('coverImageURL', e.target.value)}
                            placeholder="https://..."
                        />
                    </div>
                    <div className={styles.listHotel__field}>
                        <label htmlFor="galleryImages">Gallery image URLs</label>
                        <textarea
                            id="galleryImages"
                            name="galleryImages"
                            rows={4}
                            value={galleryText}
                            onChange={(e) => setGalleryText(e.target.value)}
                            placeholder="One image URL per line"
                        />
                        <p className={styles.listHotel__hint}>Maps to <code>galleryImages</code> (string array).</p>
                    </div>
                </section>

                <section className={styles.listHotel__section}>
                    <h2>Amenities, policies &amp; rules</h2>
                    <div className={styles.listHotel__field}>
                        <label htmlFor="amenities">Amenities <span className={styles.listHotel__required}>*</span></label>
                        <textarea
                            id="amenities"
                            name="amenities"
                            required
                            rows={4}
                            value={amenitiesText}
                            onChange={(e) => setAmenitiesText(e.target.value)}
                            placeholder="Wi‑Fi&#10;Free parking&#10;Pool"
                        />
                        <p className={styles.listHotel__hint}>One amenity per line.</p>
                    </div>
                    <div className={styles.listHotel__field}>
                        <label htmlFor="policies">Policies <span className={styles.listHotel__required}>*</span></label>
                        <textarea
                            id="policies"
                            name="policies"
                            required
                            rows={4}
                            value={policiesText}
                            onChange={(e) => setPoliciesText(e.target.value)}
                            placeholder="Cancellation policy&#10;Children policy"
                        />
                    </div>
                    <div className={styles.listHotel__field}>
                        <label htmlFor="accessibilityFeatures">Accessibility features <span className={styles.listHotel__required}>*</span></label>
                        <textarea
                            id="accessibilityFeatures"
                            name="accessibilityFeatures"
                            required
                            rows={3}
                            value={accessibilityText}
                            onChange={(e) => setAccessibilityText(e.target.value)}
                            placeholder="Wheelchair accessible entrance"
                        />
                    </div>
                    <div className={styles.listHotel__field}>
                        <label htmlFor="houseRules">House rules <span className={styles.listHotel__required}>*</span></label>
                        <textarea
                            id="houseRules"
                            name="houseRules"
                            required
                            rows={3}
                            value={houseRulesText}
                            onChange={(e) => setHouseRulesText(e.target.value)}
                            placeholder="No smoking in rooms"
                        />
                    </div>
                </section>

                <section className={styles.listHotel__section}>
                    <h2>Check-in &amp; check-out</h2>
                    <div className={styles.listHotel__row}>
                        <div className={styles.listHotel__field}>
                            <label htmlFor="checkInTime">Check-in time <span className={styles.listHotel__required}>*</span></label>
                            <input
                                id="checkInTime"
                                name="checkInTime"
                                type="time"
                                required
                                value={form.checkInTime}
                                onChange={(e) => updateField('checkInTime', e.target.value)}
                            />
                        </div>
                        <div className={styles.listHotel__field}>
                            <label htmlFor="checkOutTime">Check-out time <span className={styles.listHotel__required}>*</span></label>
                            <input
                                id="checkOutTime"
                                name="checkOutTime"
                                type="time"
                                required
                                value={form.checkOutTime}
                                onChange={(e) => updateField('checkOutTime', e.target.value)}
                            />
                        </div>
                    </div>
                </section>

                <section className={styles.listHotel__section}>
                    <h2>Contact</h2>
                    <div className={styles.listHotel__row}>
                        <div className={styles.listHotel__field}>
                            <label htmlFor="contactPhone">Contact phone <span className={styles.listHotel__required}>*</span></label>
                            <input
                                id="contactPhone"
                                name="contactPhone"
                                type="tel"
                                required
                                value={form.contactPhone}
                                onChange={(e) => updateField('contactPhone', e.target.value)}
                            />
                        </div>
                        <div className={styles.listHotel__field}>
                            <label htmlFor="contactEmail">Contact email <span className={styles.listHotel__required}>*</span></label>
                            <input
                                id="contactEmail"
                                name="contactEmail"
                                type="email"
                                required
                                value={form.contactEmail}
                                onChange={(e) => updateField('contactEmail', e.target.value)}
                            />
                        </div>
                    </div>
                </section>

                <section className={styles.listHotel__section}>
                    <h2>Payments &amp; fine print</h2>
                    <fieldset className={styles.listHotel__fieldset}>
                        <legend>Accepted payment methods <span className={styles.listHotel__required}>*</span></legend>
                        <div className={styles.listHotel__paymentGrid}>
                            {paymentOptions.map((option) => (
                                <label key={option.name} className={styles.listHotel__paymentOption}>
                                    <input
                                        type="checkbox"
                                        checked={form.acceptedPaymentMethods.includes(option.name)}
                                        onChange={() => togglePaymentMethod(option.name)}
                                    />
                                    <img src={option.src} alt="" aria-hidden />
                                    <span>{option.name}</span>
                                </label>
                            ))}
                        </div>
                        {form.acceptedPaymentMethods.length === 0 && (
                            <p className={styles.listHotel__hint}>Select at least one method before submitting (when save is enabled).</p>
                        )}
                    </fieldset>
                    <div className={styles.listHotel__field}>
                        <label htmlFor="finePrint">Fine print <span className={styles.listHotel__required}>*</span></label>
                        <textarea
                            id="finePrint"
                            name="finePrint"
                            required
                            rows={5}
                            value={form.finePrint}
                            onChange={(e) => updateField('finePrint', e.target.value)}
                            placeholder="Additional terms, resort fees, ID requirements, etc."
                        />
                    </div>
                </section>

                <footer className={styles.listHotel__actions}>
                    <p className={styles.listHotel__hint}>
                        Saving to the platform is not enabled yet. This form is for layout and field collection only.
                    </p>
                    <button type="submit" className={styles.listHotel__submit} disabled>
                        Submit listing (coming soon)
                    </button>
                    <button type="button" className={styles.listHotel__reset} onClick={() => {
                        setForm(defaultHotelForm)
                        setAmenitiesText('')
                        setPoliciesText('')
                        setAccessibilityText('')
                        setHouseRulesText('')
                        setGalleryText('')
                    }}>
                        Reset form
                    </button>
                </footer>
            </form>
        </main>
    )
}

export default ListHotel