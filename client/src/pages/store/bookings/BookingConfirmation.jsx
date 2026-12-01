import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { api } from "../../../api"

function BookingConfirmation() {
    const { bookingId } = useParams()
    const navigate = useNavigate()
    const [booking, setBooking] = useState(null)

    useEffect(() => {
        api(`/bookings/booking-confirmation/${bookingId}`).then((data) => {
            if (data.redirect) {
                navigate(data.redirect, { replace: true })
                return
            }
            setBooking(data.booking)
        })
    }, [])

    // still loading
    if (!booking) {
        return null
    }

    return (
        <div className="max-w-4xl mx-auto px-6 py-10">

            <div className="text-center mb-8">

                <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center">
                    <span className="text-3xl text-green-600">✓</span>
                </div>

                <h1 className="text-3xl font-bold text-gray-800 mt-5">
                    Booking confirmed!
                </h1>

                <p className="text-gray-500 mt-2">
                    Your reservation has been successfully confirmed.
                </p>

            </div>


            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">

                <div className="grid grid-cols-1 md:grid-cols-2">

                    <div>
                        <img
                            src={booking.home.image}
                            alt={booking.home.houseName}
                            className="w-full h-full min-h-[300px] object-cover"
                        />
                    </div>


                    <div className="p-7">

                        <p className="text-sm text-gray-500 mb-1">
                            Booking confirmed
                        </p>

                        <h2 className="text-2xl font-bold text-gray-800">
                            {booking.home.houseName}
                        </h2>

                        <p className="text-gray-500 mt-1">
                            {booking.home.location}
                        </p>

                        <div className="mt-5">
                            <p className="text-sm text-gray-500">
                                Booking ID
                            </p>

                            <p className="font-medium text-gray-800">
                                {booking._id}
                            </p>
                        </div>


                        <div className="border-t border-gray-200 my-5"></div>

                        <div className="grid grid-cols-2 gap-4">

                            <div>
                                <p className="text-sm text-gray-500">
                                    Check-in
                                </p>

                                <p className="font-semibold text-gray-800 mt-1">
                                    {booking.checkInText}
                                </p>
                            </div>


                            <div>
                                <p className="text-sm text-gray-500">
                                    Check-out
                                </p>

                                <p className="font-semibold text-gray-800 mt-1">
                                    {booking.checkOutText}
                                </p>
                            </div>

                        </div>


                        <div className="border-t border-gray-200 my-5"></div>


                        <div className="flex justify-between mb-3">

                            <span className="text-gray-600">
                                Number of nights
                            </span>

                            <span className="font-medium">
                                {booking.nights}
                            </span>

                        </div>


                        <div className="flex justify-between mb-3">

                            <span className="text-gray-600">
                                Price per night
                            </span>

                            <span className="font-medium">
                                ₹{booking.home.price}
                            </span>

                        </div>


                        <div className="border-t border-gray-200 pt-4 mt-4">

                            <div className="flex justify-between">

                                <span className="text-lg font-semibold text-gray-800">
                                    Total
                                </span>

                                <span className="text-xl font-bold text-gray-800">
                                    ₹{booking.totalPrice}
                                </span>

                            </div>

                        </div>

                    </div>

                </div>

            </div>


            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mt-6">

                <h2 className="text-xl font-semibold text-gray-800 mb-5">
                    Guest information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    <div>
                        <p className="text-sm text-gray-500">
                            Name
                        </p>

                        <p className="font-medium text-gray-800 mt-1">
                            {booking.guest.firstName} {booking.guest.lastName}
                        </p>
                    </div>


                    <div>
                        <p className="text-sm text-gray-500">
                            Email
                        </p>

                        <p className="font-medium text-gray-800 mt-1">
                            {booking.guest.email}
                        </p>
                    </div>

                </div>

            </div>


            <div className="flex flex-col sm:flex-row gap-4 mt-7">

                <Link
                    to="/my-bookings"
                    className="flex-1 text-center border border-gray-300 hover:bg-gray-50 text-gray-800 font-semibold py-3 rounded-lg transition"
                >
                    View my bookings
                </Link>

                <Link
                    to="/StayNestHomes"
                    className="flex-1 text-center bg-rose-500 hover:bg-rose-600 text-white font-semibold py-3 rounded-lg transition"
                >
                    Explore more homes
                </Link>

            </div>

        </div>
    )
}

export default BookingConfirmation
