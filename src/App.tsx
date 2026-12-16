import './App.scss'
import { BrowserRouter as Router, Routes, Route } from 'react-router'
import { useEffect } from 'react'
import { onAuthStateChange } from './services/supabase/supabaseAuthService'
import { setAuthenticatedUser, clearAuthenticatedUser } from './store/features/userSlice/user.slice'
import { initializeAuth } from './store/features/userSlice/user.thunks'
import { useAppDispatch, useAppSelector } from './hooks/useStore'
import { getToastVisibility } from './store/features/toastSlice/toast.selectors'
import Layout from './layouts/layout/layout'
import Home from './pages/public/home/home'
import HotelInfo from './pages/public/hotelInfo/hotelInfo'
import NotFound from './pages/public/notFound/notFound'
import HotelCheckout from './pages/public/hotelCheckout/hotelCheckout'
import PaymentCallbackPage from './pages/public/paymentCallback/paymentCallback'
import AboutUs from './pages/public/aboutUs/aboutUs'
import Register from './pages/public/register/register'
import Login from './pages/public/login/login'
import Support from './pages/public/support/support'
import RefundsAndCharges from './pages/public/refundsAndCharges/refundsAndCharges'
import Stays from './pages/public/stays/stays'
import Account from './pages/public/account/account'
import Privacy from './pages/public/privacy/privacy'
import TravelAlerts from './pages/public/travelAlerts/travelAlerts'
import Security from './pages/public/security/security'
import LoyaltyAndRewards from './pages/public/loyaltyAndRewards/loyaltyAndRewards'
import MyBookings from './pages/client/myBookings/myBookings'
import Favourites from './pages/client/favouriteHotels/favouriteHotels'
import SearchResults from './pages/public/searchResults/searchResults'
import ListHotel from './pages/client/listHotel/listHotel'
import MyAccount from './pages/client/myAccount/myAccount'
import AuthLayout from './layouts/authLayout/authLayout'
import ProtectedRoutesLayout from './layouts/protectedRoutes/protectedRoutes'
import Toast from './components/toast/toast'












function App() {

  const dispatch = useAppDispatch() 
  const toastVisible = useAppSelector( getToastVisibility )


  // What is the authentication state when the application first loads?
  useEffect(() => {
      dispatch(initializeAuth())
  }, [dispatch])


  // What happens to authentication after the application is running?
  useEffect(() => {
    const { data: { subscription } } = onAuthStateChange((event, session) => {
      if( event === 'SIGNED_IN' && session?.user ) {
          dispatch(setAuthenticatedUser(session.user))
      }

      if( event === 'SIGNED_OUT' ) {
        dispatch( clearAuthenticatedUser() )
      }
    })


    return () => {
      subscription.unsubscribe()
    }

  }, [ dispatch ])



  return (
    <Router>
      { toastVisible && <Toast /> }

      <Routes>
        {/* public routes */}
        <Route path='/' element={ <Layout /> }>
          <Route index element={ <Home /> } />
          <Route path='search-results' element={ <SearchResults /> } />
          <Route path="checkout/:hotelName/:hotelId/:roomId" element={ <HotelCheckout /> } />
          <Route path="payment-callback" element={ <PaymentCallbackPage /> } />
          <Route path="about-us" element={ <AboutUs /> } />
          <Route path="support">
            <Route index element={ <Support /> } />
            <Route path="refunds-and-charges" element={ <RefundsAndCharges /> } />
            <Route path="stays" element={ <Stays /> } />
            <Route path="account" element={ <Account /> } />
            <Route path="privacy" element={ <Privacy /> } />
            <Route path="travel-alerts" element={ <TravelAlerts /> } />
            <Route path="security" element={ <Security /> } />
            <Route path="loyalty-and-rewards" element={ <LoyaltyAndRewards /> } />
          </Route>
          <Route path=':hotelName/:hotelId' element={ <HotelInfo /> } />
        </Route>

        {/* protected routes */}
        <Route element={ <ProtectedRoutesLayout /> }>
            <Route path="my-account" element={ <MyAccount /> } />
            <Route path="my-bookings" element={ <MyBookings /> } />
            <Route path="list-your-hotel" element={ <ListHotel /> } />
            <Route path="favourites" element={ <Favourites /> } />
        </Route>

        <Route path="accounts" element={ <AuthLayout /> }>
          <Route index element={ <Login /> } />
          <Route path="register" element={ <Register /> } />
        </Route>

        <Route path='*' element={ <NotFound /> } />
      </Routes>
    </Router>
  )
}

export default App
