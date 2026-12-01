import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../../api"
import HomeCard from "../../components/HomeCard"
import DetailsButton from "../../components/DetailsButton"
import BookButton from "../../components/BookButton"

function FavHomes() {
    const navigate = useNavigate()
    const [favouriteHomes, setFavouriteHomes] = useState(null)

    useEffect(() => {
        api("/favHomes").then((data) => {
            if (data.redirect) {
                navigate(data.redirect, { replace: true })
                return
            }
            setFavouriteHomes(data.favouriteHomes)
        })
    }, [])

    async function handleRemove(event, homeId) {
        event.preventDefault()
        const data = await api(`/deleteFavouriteHome/${homeId}`, { method: "POST" })
        if (data.redirect) {
            navigate(data.redirect, { replace: true })
        }
    }

    // still loading
    if (!favouriteHomes) {
        return null
    }

    return (
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">
                    My Favourites
                </h1>

                <p className="text-gray-500 mt-2">
                    View and manage your favourite stays.
                </p>
            </div>

            {favouriteHomes.length === 0 ? (
                <p className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center text-gray-500">
                    You haven't added any homes to your favourites yet.
                </p>
            ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {favouriteHomes.map((home) => (
                        <HomeCard key={home._id} home={home}>
                            <DetailsButton home={home} />
                            <BookButton home={home} />
                            <form onSubmit={(event) => handleRemove(event, home._id)}>
                                <button
                                    type="submit"
                                    aria-label="Remove from favourites"
                                    className="inline-flex h-9 w-9 items-center justify-center rounded-full text-xl transition hover:scale-110 hover:bg-rose-50 cursor-pointer">
                                    ❤️
                                </button>
                            </form>
                        </HomeCard>
                    ))}
                </div>
            )}

        </main>
    )
}

export default FavHomes
