import {
    UserRound,
    BriefcaseBusiness,
    LifeBuoy,
    Bookmark,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type AccountPanelId = 'personal'

export type AccountNavItem =
    | {
          kind: 'panel'
          id: AccountPanelId
          label: string
          icon: LucideIcon
      }
    | {
          kind: 'link'
          label: string
          icon: LucideIcon
          to: string
      }

export const accountNavItems: AccountNavItem[] = [
    { kind: 'panel', id: 'personal', label: 'Personal details', icon: UserRound },
    { kind: 'link', label: 'Bookings & trips', icon: BriefcaseBusiness, to: '/my-bookings' },
    { kind: 'link', label: 'Your saves', icon: Bookmark, to: '/favourites' },
    { kind: 'link', label: 'Help & privacy', icon: LifeBuoy, to: '/support/account' },
]