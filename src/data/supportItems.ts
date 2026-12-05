import { CircleUser, 
         TriangleAlert, 
         ShieldBan, 
         Coins, 
         BedDouble,
         ShieldCheck,
         BanknoteArrowDown
} from 'lucide-react'

import type { SupportItem } from '../types/supportItem.model'







export const supportItems: SupportItem[] = [
    {
        name: 'Refunds & Charges',
        icon: BanknoteArrowDown,
        articleSlug: 'refunds-and-charges',
    },
    {
        name: 'Stays',
        icon: BedDouble,
        articleSlug: 'stays',
    },
    {
        name: 'Account',
        icon: CircleUser,
        articleSlug: 'account',
    },
    {
        name: 'Privacy',
        icon: ShieldBan,
        articleSlug: 'privacy',
    },
    {
        name: 'Travel Alerts',
        icon: TriangleAlert,
        articleSlug: 'travel-alerts',
    },
    {
        name: 'Security',
        icon: ShieldCheck,
        articleSlug: 'security',
    },
    {
        name: 'Loyalty & Rewards',
        icon: Coins,
        articleSlug: 'loyalty-and-rewards',
    }
]
