import { MapPin, Compass, ShieldCheck, Users } from 'lucide-react'







export const ourValuesData = [
    {
        title: 'Curated stays',
        description:
            'We surface hotels with clear pricing, honest descriptions, and the details you need before you book.',
        icon: Compass,
    },
    {
        title: 'Trust & transparency',
        description:
            'Cancellation rules, taxes, and policies are shown upfront so you can choose with confidence.',
        icon: ShieldCheck,
    },
    {
        title: 'Traveler-first support',
        description:
            'From search to checkout and beyond, our Help Centre and booking tools are built around your trip.',
        icon: Users,
    },
    {
        title: 'Rooted in Ghana',
        description:
            'We understand regional travel patterns and work with properties across Ghana and beyond.',
        icon: MapPin,
    },
] as const


