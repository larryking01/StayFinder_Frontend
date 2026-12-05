const locationKey = (userId: string) => `stayfinder_profile_location_${userId}`
const aboutKey = (userId: string) => `stayfinder_profile_about_${userId}`

export type ProfileLocation = {
    city: string
    country: string
}

export const loadProfileLocation = (userId: string): ProfileLocation => {
    const stored = localStorage.getItem(locationKey(userId))
    if (!stored) {
        return { city: '', country: 'Ghana' }
    }
    try {
        const parsed = JSON.parse(stored) as Partial<ProfileLocation>
        return {
            city: parsed.city ?? '',
            country: parsed.country ?? 'Ghana',
        }
    } catch {
        return { city: '', country: 'Ghana' }
    }
}

export const saveProfileLocation = (userId: string, location: ProfileLocation) => {
    localStorage.setItem(locationKey(userId), JSON.stringify(location))
}

export const loadProfileAbout = (userId: string) => localStorage.getItem(aboutKey(userId)) ?? ''

export const saveProfileAbout = (userId: string, about: string) => {
    localStorage.setItem(aboutKey(userId), about.slice(0, 160))
}