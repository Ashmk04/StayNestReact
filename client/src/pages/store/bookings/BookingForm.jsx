import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { api } from "../../../api"
import Errors from "../../../components/Errors"

function BookingForm() {
    const { id } = useParams()
    const navigate = useNavigate()

    // today's date in YYYY-MM-DD format
    const today = new Date().toISOString().split("T")[0]

    const [home, setHome] = useState(null)
    const [checkIn, setCheckIn] = useState("")
    const [checkOut, setCheckOut] = useState("")
    const [checkOutMin, setCheckOutMin] = useState(today)
    const [errorMessages, setErrorMessages] = useState([])

    useEffect(() => {
        api(`/bookings/booking-form/${id}`).then((data) => {
            if (data.redirect) {
                navigate(data.redirect, { replace: true })
                return
            }
            setHome(data.home)
        })
    }, [])

    async function handleSubmit(event) {
        event.preventDefault()

        const data = await api("/bookings/booking-confirmation", {
            method: "POST",
            body: new URLSearchParams({ homeId: home._id, checkIn, checkOut })
        })

        if (data.redirect) {
            navigate(data.redirect)
            return
        }

        // show the error and empty the dates
        setErrorMessages(data.errorMessages)
        setCheckIn("")
        setCheckOut("")
        setCheckOutMin(today)
        window.scrollTo(0, 0)
    }

    // still loading
    if (!home) {
        return null
    }

    // price is calculated again every time a date changes
    let totalText = "₹0"
    let finalText = "₹0"

    if (checkIn && checkOut) {
        const nights = (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)

        if (nights > 0) {
            totalText = `₹${home.price} × ${nights}`
            finalText = `₹${nights * home.price}`
        }
    }

    return (
        <div className="max-w-5xl mx-auto px-4 py-8">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                <div className="bg-white rounded-2xl shadow-md overflow-hidden">

                    <img
                        src={home.image}
                        alt={home.houseName}
                        className="w-full h-72 object-cover"
                    />

                    <div className="p-6">

                        <h1 className="text-2xl font-bold text-gray-800">
                            {home.houseName}
                        </h1>

                        <p className="text-gray-500 mt-2">
                            {home.location}
                        </p>

                        <div className="flex items-center gap-2 mt-3">
                            <span className="text-yellow-500">★</span>
                            <span className="font-medium">
                                {home.rating}
                            </span>
                        </div>

                        <p className="text-gray-600 mt-4">
                            {home.description}
                        </p>

                        <div className="mt-5">
                            <span className="text-2xl font-bold">
                                ₹{home.price}{" "}
                            </span>
                            <span className="text-gray-500">
                                / night
                            </span>
                        </div>

                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-md p-6">

                    <h2 className="text-2xl font-bold text-gray-800 mb-6">
                        Reserve your stay
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <Errors errorMessages={errorMessages} />

                        <div className="mb-5">

                            <label
                                htmlFor="checkIn"
                                className="block text-sm font-medium text-gray-700 mb-2"
                            >
                                Check-in
                            </label>

                            <input
                                type="date"
                                id="checkIn"
                                name="checkIn"
                                min={today}
                                value={checkIn}
                                onChange={(event) => {
                                    setCheckIn(event.target.value)
                                    setCheckOutMin(event.target.value)
                                }}
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-400"
                            />

                        </div>

                        <div className="mb-5">

                            <label
                                htmlFor="checkOut"
                                className="block text-sm font-medium text-gray-700 mb-2"
                            >
                                Check-out
                            </label>

                            <input
                                type="date"
                                id="checkOut"
                                name="checkOut"
                                min={checkOutMin}
                                value={checkOut}
                                onChange={(event) => setCheckOut(event.target.value)}
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-400"
                            />

                        </div>

                        <div className="border-t pt-5 mt-6">

                            <div className="flex justify-between mb-3">
                                <span className="text-gray-600">
                                    ₹{home.price} × nights
                                </span>

                                <span id="totalPrice">
                                    {totalText}
                                </span>
                            </div>

                            <div className="flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span id="finalPrice">
                                    {finalText}
                                </span>
                            </div>

                        </div>

                        <button
                            type="submit"
                            className="w-full mt-6 bg-rose-500 hover:bg-rose-600 text-white font-semibold py-3 rounded-lg transition"
                        >
                            Reserve
                        </button>

                    </form>

                </div>

            </div>

        </div>
    )
}

export default BookingForm
