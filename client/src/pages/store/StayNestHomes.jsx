import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../../api"
import HomeCard from "../../components/HomeCard"
import DetailsButton from "../../components/DetailsButton"
import BookButton from "../../components/BookButton"
import FavouriteButton from "../../components/FavouriteButton"

function StayNestHomes() {
    const navigate = useNavigate()
    const [registeredHomes, setRegisteredHomes] = useState(null)

    useEffect(() => {
        api("/StayNestHomes").then((data) => {
            if (data.redirect) {
                navigate(data.redirect, { replace: true })
                return
            }
            setRegisteredHomes(data.registeredHomes)
        })
    }, [])

    // still loading
    if (!registeredHomes) {
        return null
    }

    return (
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">
                    Find Your Perfect Stay
                </h1>

                <p className="text-gray-500 mt-2">
                    Browse unique homes hosted by people around the world.
                </p>
            </div>

            {registeredHomes.length === 0 ? (
                <p className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center text-gray-500">
                    No homes have been listed yet.
                </p>
            ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {registeredHomes.map((home) => (
                        <HomeCard key={home._id} home={home}>
                            <DetailsButton home={home} />
                            <BookButton home={home} />
                            <FavouriteButton home={home} />
                        </HomeCard>
                    ))}
                </div>
            )}

        </main>
    )
}

export default StayNestHomes
