# StayFinder Frontend

A hotel discovery and booking web app built with **React 19**, **TypeScript**, and **Vite**. Users can search stays, browse property details, complete checkout, manage reservations, and sign in via **Supabase Auth** while hotel, room, booking, and review data comes from the **StayFinder REST API**.

---

## Tech stack

| Area | Libraries |
|------|-----------|
| UI | React 19, React Compiler (Babel plugin) |
| Language | TypeScript |
| Build | Vite 8 |
| Routing | React Router 7 |
| State | Redux Toolkit (`createSlice`, `createAsyncThunk`) |
| HTTP | Axios (public and authenticated instances) |
| Auth | Supabase Auth (`@supabase/supabase-js`) |
| Styling | SCSS modules, shared partials under `src/style/` |
| Icons | Lucide React, React Icons |
| Dates | DayPicker (`@daypicker/react`) |
| Quality | ESLint |

---

## Features

### Authentication (Supabase)

- Register and sign in with email and password
- Sign out
- Password reset flow (thunks wired; confirm redirect URL in app config)
- Profile updates via Supabase user metadata
- Protected routes with session restore on load (`initializeAuth`)

### Hotels and search

- Home page with featured listings from the API
- Reservation widget: destination, dates, guests, and rooms (persisted in `localStorage`)
- Search results filtered client-side by hotel name, city, country, and address
- Hotel detail pages: gallery, amenities, policies, rooms, and payment methods

### Bookings

- Multi-step checkout (`BookingFlowStepper`) with guest details and pricing/tax breakdown
- Create bookings via authenticated API
- **My bookings**: list reservations for the signed-in user
- Cancel or delete bookings from booking cards

### Reviews

- Fetch and display hotel reviews and ratings on property pages
- Review summary UI components

### UI and UX

- Responsive navbar with mobile navigation and account menus
- Global toast notifications (Redux-driven)
- Loading and empty states
- About Us and Support pages

### In progress or placeholder

- **Favourites** (`/favourites`) — route exists; page is a stub
- **List your hotel** (`/list-your-hotel`) — protected route; page is a stub
- Payment fields on checkout are presentational (no live payment gateway)
- Server-side hotel search API exists (`searchHotels` thunk) but search results primarily use in-memory filtering

---

## Project structure

```text
src/
├── api/                 # Axios instances (public + bearer token)
├── assets/              # Images, fonts
├── components/          # Reusable UI (SCSS modules)
├── data/                # Static data (menus, filters, suggestions, etc.)
├── hooks/               # useAppDispatch, useAppSelector, useMediaQuery
├── layouts/             # layout, authLayout, protectedRoutes
├── pages/
│   ├── public/          # Home, search, hotel info, checkout, auth pages, …
│   └── client/          # myBookings, favourites, listHotel
├── services/
│   └── supabase/        # Supabase client and auth helpers
├── store/
│   └── features/        # Per-domain slices (hotel, room, booking, …)
├── style/               # Global SCSS: colours, mixins, resets, fonts
├── types/               # Domain models and component prop types
├── utils/               # Formatting, validation, booking math, persistence
├── App.tsx              # Router, auth listeners, toast
├── index.scss           # Fonts, CSS variables, global utilities
└── main.tsx             # React root + Redux Provider
```

Routing is defined in [`src/App.tsx`](src/App.tsx), not a separate `routes/` folder. Domain types live under `types/`, not `models/`.

**Note:** Some duplicate page folders may exist directly under `src/pages/`; the app imports only from `pages/public/` and `pages/client/`.

---

## Routes

| Path | Description | Auth |
|------|-------------|------|
| `/` | Home | Public |
| `/:hotelName/:hotelId` | Hotel details | Public |
| `/search-results?query=…` | Search results | Public |
| `/checkout/:hotelName/:hotelId/:roomId` | Checkout | Public |
| `/about-us`, `/support` | Static pages | Public |
| `/accounts` | Login | Public |
| `/accounts/register` | Register | Public |
| `/my-bookings` | User bookings | Required |
| `/list-your-hotel` | Host listing (stub) | Required |
| `/favourites` | Wishlist (stub) | Required |

---

## Getting started

### Prerequisites

- Node.js 20+ recommended
- npm

### Installation

```bash
git clone <repository-url>
cd StayFinder_Frontend
npm install
```

---

## Environment variables

Create a `.env` file in the project root (see [`.env.example`](.env.example)):

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
VITE_STAYFINDER_PROJECT_URL=https://your-project.supabase.co
VITE_STAYFINDER_PUBLISHABLE_KEY=your-supabase-anon-key
```

| Variable | Purpose |
|----------|---------|
| `VITE_API_BASE_URL` | StayFinder backend REST API base URL |
| `VITE_STAYFINDER_PROJECT_URL` | Supabase project URL (required at startup) |
| `VITE_STAYFINDER_PUBLISHABLE_KEY` | Supabase anon/public key (required at startup) |

Authenticated API requests send `Authorization: Bearer <supabase_access_token>` from the active Supabase session.

---

## Development

```bash
npm run dev
```

App URL: [http://localhost:5173](http://localhost:5173)

Ensure the backend API and Supabase project are configured before testing auth and bookings.

---

## Production build

```bash
npm run build
npm run preview
```

`build` runs TypeScript project references (`tsc -b`) then Vite production output.

---

## Linting

```bash
npm run lint
```

---

## Backend integration

The frontend uses two integration points:

1. **Supabase** — user registration, login, session, and profile metadata.
2. **StayFinder API** (`VITE_API_BASE_URL`) — hotels, rooms, bookings, and reviews.

Typical response shape for API success: `{ message, data }` (thunks read `response.data.data`).

Example endpoints used in the codebase:

| Domain | Examples |
|--------|----------|
| Hotels | `GET /hotels/all-hotels`, `GET /hotels/find-by-id/:id`, `GET /hotels/find-by-search-query` |
| Rooms | `GET /rooms/all-rooms`, `GET /rooms/find-by-hotel/:hotelId`, `GET /rooms/find-by-id/:roomId` |
| Bookings | `POST /bookings/add-new`, `GET /bookings/find-by-user/:userId`, cancel/delete actions |
| Reviews | `GET /reviews/find-by-hotel/:hotelId` |

---

## Styling and theme

Design tokens live in [`src/style/_colours.scss`](src/style/_colours.scss) (active theme: teal and mint). [`src/index.scss`](src/index.scss) exposes them as CSS custom properties (`--brand-primary`, `--body-bg`, etc.). Components use co-located `*.module.scss` files and shared mixins from `src/style/_mixins.scss`.

Fonts: **Poppins** (primary UI), **Lora**, and **Montserrat** (self-hosted under `src/assets/fonts/`).

---

## Redux store

Slices registered in [`src/store/store.ts`](src/store/store.ts):

- `hotels` — listings, selected hotel, app display name (`Stayfinder`)
- `rooms` — rooms and selected room
- `reservation` — search widget state (dates, guests, UI toggles)
- `bookings` — user bookings and submission state
- `reviews` — reviews for the current hotel
- `user` — normalized Supabase user and auth flags
- `toast` — global notification payload

Use `useAppDispatch` and `useAppSelector` from [`src/hooks/useStore.ts`](src/hooks/useStore.ts).

---

## Future enhancements

- Advanced search and filters (including full use of API search)
- Favourites / wishlist implementation
- List-your-hotel host flow
- Payment gateway integration
- Submit reviews from the UI
- Dark mode and i18n
- Backend notification workflows surfaced in the UI

---

## Author

**Larry Williams** — Software Developer

---

## License

MIT License