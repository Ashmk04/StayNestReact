import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { api } from "../../../api"

function MyBookings() {
    const navigate = useNavigate()
    const [bookings, setBookings] = useState(null)

    useEffect(() => {
        api("/my-bookings").then((data) => {
            if (data.redirect) {
                navigate(data.redirect, { replace: true })
                return
            }
            setBookings(data.bookings)
        })
    }, [])

    async function handleCancel(event, bookingId) {
        event.preventDefault()
        const data = await api(`/cancel-booking/${bookingId}`, { method: "POST" })
        if (data.redirect) {
            navigate(data.redirect, { replace: true })
        }
    }

    // still loading
    if (!bookings) {
        return null
    }

    return (
        <div className="max-w-6xl mx-auto px-6 py-8">

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">
                    My Bookings
                </h1>

                <p className="text-gray-500 mt-2">
                    View and manage your upcoming and previous stays.
                </p>
            </div>


            {bookings.length > 0 ? (

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {bookings.map((booking) => (

                        <div key={booking._id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition">

                            {/* Home Image */}
                            <div className="relative">

                                <img
                                    src={booking.homeImage}
                                    alt={booking.homeImage}
                                    className="w-full h-56 object-cover"
                                />

                                {/* Status */}
                                <div className="absolute top-3 right-3">

                                    {booking.status === "confirmed" && (
                                        <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                                            Confirmed
                                        </span>
                                    )}

                                    {booking.status === "cancelled" && (
                                        <span className="bg-red-100 text-red-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                                            Cancelled
                                        </span>
                                    )}

                                </div>

                            </div>


                            {/* Booking Details */}
                            <div className="p-5">

                                {/* Home */}
                                <h2 className="text-xl font-semibold text-gray-800">
                                    {booking.homeTitle}
                                </h2>

                                <p className="text-gray-500 text-sm mt-1">
                                    {booking.homeLocation}
                                </p>


                                {/* Dates */}
                                <div className="grid grid-cols-2 gap-4 mt-5">

                                    <div>
                                        <p className="text-xs text-gray-500 uppercase">
                                            Check-in
                                        </p>

                                        <p className="text-sm font-semibold text-gray-800 mt-1">
                                            {booking.checkInText}
                                        </p>
                                    </div>


                                    <div>
                                        <p className="text-xs text-gray-500 uppercase">
                                            Check-out
                                        </p>

                                        <p className="text-sm font-semibold text-gray-800 mt-1">
                                            {booking.checkOutText}
                                        </p>
                                    </div>

                                </div>


                                {/* Nights */}
                                <div className="flex justify-between mt-5">

                                    <span className="text-gray-500">
                                        Nights
                                    </span>

                                    <span className="font-medium text-gray-800">
                                        {booking.nights}
                                    </span>

                                </div>


                                {/* Total */}
                                <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between">

                                    <span className="font-semibold text-gray-800">
                                        Total
                                    </span>

                                    <span className="font-bold text-gray-800">
                                        ₹{booking.totalPrice}
                                    </span>

                                </div>


                                {/* Booking ID */}
                                <p className="text-xs text-gray-400 mt-4">
                                    Booking ID: {booking._id}
                                </p>


                                {/* Actions */}
                                {booking.status === "confirmed" && (

                                    <div className="flex gap-3 mt-5">

                                        <form
                                            onSubmit={(event) => handleCancel(event, booking._id)}
                                            className="flex-1"
                                        >

                                            <button
                                                type="submit"
                                                className="w-full border border-red-300 text-red-500 hover:bg-red-50 py-2.5 rounded-lg text-sm font-medium transition"
                                            >
                                                Cancel
                                            </button>

                                        </form>

                                    </div>

                                )}

                            </div>

                        </div>

                    ))}

                </div>

            ) : (

                /* No Bookings */
                <div className="bg-white border border-gray-200 rounded-2xl text-center py-16 px-6">

                    <div className="text-5xl mb-5">
                        🏡
                    </div>

                    <h2 className="text-2xl font-semibold text-gray-800">
                        No bookings yet
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Your booked stays will appear here.
                    </p>

                    <Link
                        to="/StayNestHomes"
                        className="inline-block mt-6 bg-rose-500 hover:bg-rose-600 text-white font-semibold px-6 py-3 rounded-lg transition"
                    >
                        Explore homes
                    </Link>

                </div>

            )}

        </div>
    )
}

export default MyBookings
