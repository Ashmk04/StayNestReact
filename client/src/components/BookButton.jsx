import { Link } from "react-router-dom"

function BookButton({ home }) {
    return (
        <Link to={`/bookings/booking-form/${home._id}`}
            className="inline-flex flex-1 items-center justify-center rounded-lg bg-emerald-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-emerald-600 cursor-pointer">
            Book Now
        </Link>
    )
}

export default BookButton
