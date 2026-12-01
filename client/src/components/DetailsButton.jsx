import { Link } from "react-router-dom"

function DetailsButton({ home }) {
    return (
        <Link to={`/home/${home._id}`} className="inline-flex flex-1 items-center justify-center rounded-lg bg-indigo-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-indigo-600">
            Details
        </Link>
    )
}

export default DetailsButton
