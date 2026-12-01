import { useEffect, useState } from "react"
import { Routes, Route, useLocation } from "react-router-dom"
import { api } from "./api"
import Page from "./components/Page"

import Login from "./pages/auth/Login"
import Signup from "./pages/auth/Signup"
import EditHome from "./pages/host/EditHome"
import ListedHomes from "./pages/host/ListedHomes"
import StayNest from "./pages/store/StayNest"
import StayNestHomes from "./pages/store/StayNestHomes"
import FavHomes from "./pages/store/FavHomes"
import HomeDetails from "./pages/store/HomeDetails"
import BookingForm from "./pages/store/bookings/BookingForm"
import BookingConfirmation from "./pages/store/bookings/BookingConfirmation"
import MyBookings from "./pages/store/bookings/MyBookings"
import NotFound from "./pages/NotFound"

function App() {
    const location = useLocation()
    const [session, setSession] = useState(null)

    // runs every time the URL changes
    useEffect(() => {
        window.scrollTo(0, 0)
        api("/me").then((data) => setSession(data))
    }, [location.key])

    // wait until we know if the user is logged in
    if (!session) {
        return null
    }

    // user is null when nobody is logged in
    const user = session.isLoggedin ? session.user : null

    // key={location.key} gives a fresh page on every navigation
    return (
        <Routes key={location.key}>
            <Route path="/" element={
                <Page title="StayNest" currentPage="StayNest" user={user}>
                    <StayNest user={user} />
                </Page>
            } />

            {/* login and signup always show the logged-out navbar */}
            <Route path="/login" element={
                <Page title="Login" currentPage="login" user={null}>
                    <Login />
                </Page>
            } />
            <Route path="/signup" element={
                <Page title="signUp" currentPage="signup" user={null}>
                    <Signup />
                </Page>
            } />

            {/* guest pages */}
            <Route path="/StayNestHomes" element={
                <Page title="StayNestHomes" currentPage="Homes" user={user}>
                    <StayNestHomes />
                </Page>
            } />
            <Route path="/home/:id" element={
                <Page title="homeDetails" currentPage="Homes" user={user}>
                    <HomeDetails />
                </Page>
            } />
            <Route path="/favHomes" element={
                <Page title="favourites" currentPage="Favourite" user={user}>
                    <FavHomes />
                </Page>
            } />
            <Route path="/my-bookings" element={
                <Page title="My Bookings" currentPage="bookings" user={user}>
                    <MyBookings />
                </Page>
            } />
            <Route path="/bookings/booking-form/:id" element={
                <Page title="My Bookings" currentPage="Bookings" user={user}>
                    <BookingForm />
                </Page>
            } />
            <Route path="/bookings/booking-confirmation/:bookingId" element={
                <Page title="Booking Confirmed" currentPage="bookings" user={user}>
                    <BookingConfirmation />
                </Page>
            } />

            {/* host pages */}
            <Route path="/add-home" element={
                <Page title="Register Home" currentPage="add-home" user={user}>
                    <EditHome />
                </Page>
            } />
            <Route path="/editHome/:homeId" element={
                <Page title="Edit Home" currentPage="add-home" user={user}>
                    <EditHome />
                </Page>
            } />
            <Route path="/listedHomes" element={
                <Page title="listedHomes" currentPage="listedHomes" user={user}>
                    <ListedHomes />
                </Page>
            } />

            {/* any other URL */}
            <Route path="*" element={
                <Page title="page not found" currentPage="404" user={user}>
                    <NotFound />
                </Page>
            } />
        </Routes>
    )
}

export default App
