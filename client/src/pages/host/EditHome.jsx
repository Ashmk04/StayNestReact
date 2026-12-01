import { useEffect, useState } from "react"
import { useLocation, useNavigate, useParams } from "react-router-dom"
import { api } from "../../api"
import Errors from "../../components/Errors"

// used for both "Register Home" (/add-home) and "Edit Home" (/editHome/:homeId)
function EditHome() {
    const { homeId } = useParams()
    const location = useLocation()
    const navigate = useNavigate()

    const [loading, setLoading] = useState(true)
    const [editing, setEditing] = useState(false)
    const [errorMessages, setErrorMessages] = useState([])
    const [form, setForm] = useState({
        _id: "",
        houseName: "",
        contact: "",
        price: "",
        location: "",
        rating: "",
        description: ""
    })

    useEffect(() => {
        // location.search is the "?editing=true" part of the URL
        const url = homeId ? `/editHome/${homeId}${location.search}` : "/add-home"

        api(url).then((data) => {
            if (data.redirect) {
                navigate(data.redirect, { replace: true })
                return
            }

            // fill the form with the old values while editing
            if (data.editing) {
                setForm({
                    _id: data.home._id,
                    houseName: data.home.houseName,
                    contact: data.home.contact,
                    price: data.home.price,
                    location: data.home.location,
                    rating: data.home.rating,
                    description: data.home.description
                })
            }
            setEditing(data.editing)
            setLoading(false)
        })
    }, [])

    function handleChange(event) {
        setForm({ ...form, [event.target.name]: event.target.value })
    }

    async function handleSubmit(event) {
        event.preventDefault()
        const formElement = event.target

        // FormData sends the text fields and the image file together
        const data = await api(editing ? "/editHome" : "/add-home", {
            method: "POST",
            body: new FormData(formElement)
        })

        if (data.redirect) {
            navigate(data.redirect)
            return
        }

        setErrorMessages(data.errorMessages)
        if (formElement.image) {
            formElement.image.value = ""
        }
        window.scrollTo(0, 0)
    }

    if (loading) {
        return null
    }

    return (
        <div className="flex min-h-[calc(100vh-4rem)] justify-center px-4 py-10">

            <div className="w-full max-w-lg rounded-2xl bg-white px-6 py-8 shadow-lg sm:px-8 sm:py-10">

                <h1 className="mb-6 text-center text-3xl font-bold text-rose-500">
                    {editing ? "Update Home Details" : "Register Your Home"}
                </h1>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <Errors errorMessages={errorMessages} />

                    <input
                        type="hidden"
                        name="_id"
                        value={form._id}
                    />

                    <input
                        type="text"
                        placeholder="Enter home name"
                        name="houseName"
                        value={form.houseName}
                        onChange={handleChange}
                        required
                        className="w-full rounded-xl border border-gray-300 px-4 py-3
                               focus:border-transparent focus:outline-none focus:ring-2 focus:ring-rose-400"
                    />

                    <input
                        type="tel"
                        placeholder="Enter contact number"
                        name="contact"
                        value={form.contact}
                        onChange={handleChange}
                        required
                        className="w-full rounded-xl border border-gray-300 px-4 py-3
                               focus:border-transparent focus:outline-none focus:ring-2 focus:ring-rose-400"
                    />

                    <input
                        type="number"
                        placeholder="Price per night"
                        name="price"
                        value={form.price}
                        onChange={handleChange}
                        required
                        min="0"
                        className="w-full rounded-xl border border-gray-300 px-4 py-3
                               focus:border-transparent focus:outline-none focus:ring-2 focus:ring-rose-400"
                    />

                    <input
                        type="text"
                        placeholder="Enter location"
                        name="location"
                        value={form.location}
                        onChange={handleChange}
                        required
                        className="w-full rounded-xl border border-gray-300 px-4 py-3
                               focus:border-transparent focus:outline-none focus:ring-2 focus:ring-rose-400"
                    />

                    <input
                        type="number"
                        placeholder="Rating"
                        name="rating"
                        value={form.rating}
                        onChange={handleChange}
                        required
                        min="0"
                        max="5"
                        step="0.1"
                        className="w-full rounded-xl border border-gray-300 px-4 py-3
                               focus:border-transparent focus:outline-none focus:ring-2 focus:ring-rose-400"
                    />

                    <input
                        type="file"
                        name="image"
                        accept="image/*"
                        required={!editing}
                        className="w-full cursor-pointer rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-600
                               file:mr-4 file:cursor-pointer file:rounded-lg file:border-0 file:bg-rose-50
                               file:px-4 file:py-2 file:text-sm file:font-semibold file:text-rose-600
                               hover:file:bg-rose-100
                               focus:border-transparent focus:outline-none focus:ring-2 focus:ring-rose-400"
                    />

                    <textarea
                        placeholder="Describe your home"
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        required
                        rows="4"
                        className="w-full rounded-xl border border-gray-300 px-4 py-3
                               focus:border-transparent focus:outline-none focus:ring-2 focus:ring-rose-400 resize-none" />

                    <button
                        type="submit"
                        className="w-full cursor-pointer rounded-xl bg-rose-500 py-3
                               font-semibold text-white transition duration-200 hover:bg-rose-600">
                        {editing ? "Update Home" : "Register Home"}
                    </button>

                </form>

            </div>

        </div>
    )
}

export default EditHome
