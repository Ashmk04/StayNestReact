import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { api } from "../../api"
import HomeCard from "../../components/HomeCard"
import DetailsButton from "../../components/DetailsButton"
import BookButton from "../../components/BookButton"
import FavouriteButton from "../../components/FavouriteButton"

// the landing page "/"
function StayNest({ user }) {
    const [registeredHomes, setRegisteredHomes] = useState(null)

    useEffect(() => {
        api("/").then((data) => setRegisteredHomes(data.registeredHomes))
    }, [])

    // still loading
    if (!registeredHomes) {
        return null
    }

    return (
        <>
            <section className="bg-gradient-to-b from-rose-50 to-gray-50 px-4 py-14 text-center sm:py-20 ">

                {user && user.userType === "host" ? (
                    <>
                        <h1 className="text-3xl font-bold text-rose-500 sm:text-4xl md:text-5xl">
                            Turn your home into a stay
                        </h1>
                        <p className="mx-auto mt-3 max-w-xl text-sm text-gray-500 sm:text-base">
                            Share your space with guests and start earning from your property.
                        </p>

                        <Link to="/add-home" className="mt-6 inline-block rounded-lg bg-rose-500 px-6 py-2.5 font-semibold
                            text-white shadow-md transition duration-200 hover:bg-rose-600">
                            List Your Home
                        </Link>
                    </>
                ) : (
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-800">
                            Find Your Perfect Stay
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Discover comfortable homes, unique stays, and memorable places for your next trip.
                        </p>
                    </div>
                )}

            </section>

            <main className="mx-auto max-w-7xl px-4 py-1 sm:px-6 lg:px-8">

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
        </>
    )
}

export default StayNest
