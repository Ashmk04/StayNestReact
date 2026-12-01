import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { api } from "../../api"
import HomeCard from "../../components/HomeCard"

function ListedHomes() {
    const navigate = useNavigate()
    const [registeredHomes, setRegisteredHomes] = useState(null)

    useEffect(() => {
        api("/listedHomes").then((data) => {
            if (data.redirect) {
                navigate(data.redirect, { replace: true })
                return
            }
            setRegisteredHomes(data.registeredHomes)
        })
    }, [])

    async function handleDelete(event, homeId) {
        event.preventDefault()
        const data = await api(`/deleteHome/${homeId}`, { method: "POST" })
        if (data.redirect) {
            navigate(data.redirect, { replace: true })
        }
    }

    // still loading
    if (!registeredHomes) {
        return null
    }

    return (
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

            <div className="mb-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
                <h1 className="text-2xl font-bold text-rose-500 sm:text-3xl">
                    Your Listings
                </h1>
                <Link to="/add-home" className="rounded-lg bg-rose-500 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-rose-600">
                    + List a New Home
                </Link>
            </div>

            {registeredHomes.length === 0 ? (
                <p className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center text-gray-500">
                    You haven't listed any homes yet.
                </p>
            ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {registeredHomes.map((home) => (
                        <HomeCard key={home._id} home={home}>
                            <Link to={`/editHome/${home._id}?editing=true`} className="inline-flex flex-1 items-center justify-center rounded-lg bg-blue-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-600">
                                Edit
                            </Link>
                            <form onSubmit={(event) => handleDelete(event, home._id)} className="flex-1">
                                <button className="inline-flex w-full items-center justify-center rounded-lg bg-red-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-red-600 cursor-pointer">
                                    Delete
                                </button>
                            </form>
                        </HomeCard>
                    ))}
                </div>
            )}

        </main>
    )
}

export default ListedHomes
