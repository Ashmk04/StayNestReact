import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { api } from "../../api"
import BookButton from "../../components/BookButton"
import FavouriteButton from "../../components/FavouriteButton"

function HomeDetails() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [home, setHome] = useState(null)

    useEffect(() => {
        api(`/home/${id}`).then((data) => {
            if (data.redirect) {
                navigate(data.redirect, { replace: true })
                return
            }
            setHome(data.home)
        })
    }, [])

    // still loading
    if (!home) {
        return null
    }

    return (
        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">

            <h1 className="mb-6 text-center text-2xl font-bold text-rose-500 sm:text-left sm:text-3xl">
                Home Details
            </h1>

            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-2">

                    <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100 md:aspect-auto md:h-full">
                        <img src={home.image} alt={home.houseName} className="h-full w-full object-cover" />
                    </div>

                    <div className="flex flex-col gap-3 p-6 sm:p-8">

                        <h2 className="text-2xl font-bold text-gray-900">
                            {home.houseName}
                        </h2>

                        <p className="text-sm text-gray-500">
                            📍 {home.location}
                        </p>

                        <p className="text-sm text-gray-500">
                            ☎️ {home.contact}
                        </p>

                        {home.description && (
                            <p className="mt-1 text-sm leading-relaxed text-gray-600">
                                {home.description}
                            </p>
                        )}

                        <div className="mt-2 flex items-center justify-between border-t border-gray-100 pt-4">
                            <p className="text-2xl font-bold text-gray-900">
                                🏷️ {home.price} <span className="text-sm font-normal text-gray-500">/ night</span>
                            </p>
                            <p className="font-semibold text-gray-700">
                                ⭐ {home.rating}
                            </p>
                        </div>

                        <div className="mt-4 flex items-center gap-3">
                            <BookButton home={home} />
                            <FavouriteButton home={home} />
                        </div>

                    </div>

                </div>
            </div>

        </main>
    )
}

export default HomeDetails
