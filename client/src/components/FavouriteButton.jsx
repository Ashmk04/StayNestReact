import { useNavigate } from "react-router-dom"
import { api } from "../api"

function FavouriteButton({ home }) {
    const navigate = useNavigate()

    async function handleSubmit(event) {
        event.preventDefault()
        const data = await api("/favHomes", {
            method: "POST",
            body: new URLSearchParams({ id: home._id })
        })
        if (data.redirect) {
            navigate(data.redirect)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <button
                type="submit"
                aria-label="Add to favourites"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-xl transition hover:scale-110 hover:bg-rose-50 cursor-pointer"
            >❤️</button>
        </form>
    )
}

export default FavouriteButton
